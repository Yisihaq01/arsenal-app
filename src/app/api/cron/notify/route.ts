import { NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import webpush from "web-push";

import { db } from "@/db/client";
import {
  matchState,
  pushSubscriptions,
} from "@/db/schema";

import {
  getMatchById,
  getNextMatch,
} from "@/lib/api/football-data";

import type { Match } from "@/lib/types";

export const dynamic = "force-dynamic";

const NOTIFICATION_WINDOW_MS =
  15 * 60 * 1000;

type NotificationPayload = {
  title: string;
  body: string;
  url: string;
  tag: string;
};

function isLiveStatus(
  status: Match["status"]
) {
  return (
    status === "LIVE" ||
    status === "IN_PLAY" ||
    status === "PAUSED"
  );
}

async function sendPushNotification(
  payload: NotificationPayload
) {
  const publicKey =
    process.env.NEXT_PUBLIC_VAPID_KEY;

  const privateKey =
    process.env.VAPID_PRIVATE_KEY;

  const subject =
    process.env.VAPID_SUBJECT;

  if (
    !publicKey ||
    !privateKey ||
    !subject
  ) {
    throw new Error(
      "VAPID environment variables are missing."
    );
  }

  webpush.setVapidDetails(
    subject,
    publicKey,
    privateKey
  );

  const subscriptions =
    await db
      .select()
      .from(pushSubscriptions);

  if (subscriptions.length === 0) {
    return 0;
  }

  let sent = 0;

  await Promise.all(
    subscriptions.map(
      async (subscription) => {
        try {
          await webpush.sendNotification(
            {
              endpoint:
                subscription.endpoint,
              keys: {
                p256dh:
                  subscription.p256dh,
                auth:
                  subscription.auth,
              },
            },
            JSON.stringify(payload)
          );

          sent += 1;
        } catch (error) {
          const statusCode =
            (
              error as {
                statusCode?: number;
              }
            ).statusCode;

          // The browser subscription no longer
          // exists, so remove it from Turso.
          if (
            statusCode === 404 ||
            statusCode === 410
          ) {
            await db
              .delete(pushSubscriptions)
              .where(
                eq(
                  pushSubscriptions.endpoint,
                  subscription.endpoint
                )
              );

            return;
          }

          console.error(
            "Push notification failed:",
            error
          );
        }
      }
    )
  );

  return sent;
}

async function getRelevantMatch():
  Promise<Match | null> {
  const [latestState] =
    await db
      .select()
      .from(matchState)
      .orderBy(
        desc(matchState.updatedAt)
      )
      .limit(1);

  // If we were already tracking a match,
  // keep polling it until it is no longer
  // scheduled/live/paused.
  if (
    latestState &&
    [
      "SCHEDULED",
      "LIVE",
      "IN_PLAY",
      "PAUSED",
    ].includes(latestState.status)
  ) {
    return getMatchById(
      latestState.matchId,
      true
    );
  }

  // Otherwise look for Arsenal's next match.
  const nextMatch =
    await getNextMatch();

  if (!nextMatch) {
    return null;
  }

  const kickoffTime =
    new Date(
      nextMatch.utcKickoff
    ).getTime();

  const timeUntilKickoff =
    kickoffTime - Date.now();

  // We only begin tracking a new match
  // when it is within 15 minutes.
  if (
    timeUntilKickoff >
    NOTIFICATION_WINDOW_MS
  ) {
    return null;
  }

  return (
    (await getMatchById(
      nextMatch.id,
      true
    )) ?? nextMatch
  );
}

export async function GET(
  request: Request
) {
  try {
    const cronSecret =
      process.env.CRON_SECRET;

    if (!cronSecret) {
      console.error(
        "CRON_SECRET is missing."
      );

      return NextResponse.json(
        {
          error:
            "Cron configuration is missing.",
        },
        {
          status: 500,
        }
      );
    }

    const authorization =
      request.headers.get(
        "authorization"
      );

    if (
      authorization !==
      `Bearer ${cronSecret}`
    ) {
      return NextResponse.json(
        {
          error: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    const match =
      await getRelevantMatch();

    if (!match) {
      return NextResponse.json({
        success: true,
        message:
          "No Arsenal match is within the notification window.",
      });
    }

    const currentHomeScore =
      match.score.home ?? 0;

    const currentAwayScore =
      match.score.away ?? 0;

    const [previousState] =
      await db
        .select()
        .from(matchState)
        .where(
          eq(
            matchState.matchId,
            match.id
          )
        )
        .limit(1);

    const notifications: string[] =
      [];

    // Do not send notifications the very
    // first time we see a match. Establish
    // the baseline snapshot first.
    if (previousState) {
      const previousHomeScore =
        previousState.homeScore ?? 0;

      const previousAwayScore =
        previousState.awayScore ?? 0;

      const scoreLine =
        `${match.home.shortName} ` +
        `${currentHomeScore}–${currentAwayScore} ` +
        `${match.away.shortName}`;

      const becameLive =
        previousState.status ===
          "SCHEDULED" &&
        isLiveStatus(
          match.status
        );

      const scoreIncreased =
        currentHomeScore >
          previousHomeScore ||
        currentAwayScore >
          previousAwayScore;

      const becameFinished =
        previousState.status !==
          "FINISHED" &&
        match.status ===
          "FINISHED";

      if (becameFinished) {
        await sendPushNotification({
          title: "Full time",
          body: scoreLine,
          url: `/match/${match.id}`,
          tag: `match-${match.id}-full-time`,
        });

        notifications.push(
          "full-time"
        );
      } else {
        if (becameLive) {
          await sendPushNotification({
            title: "Kickoff",
            body:
              `${match.home.shortName} vs ` +
              `${match.away.shortName} is underway.`,
            url: `/match/${match.id}`,
            tag: `match-${match.id}-kickoff`,
          });

          notifications.push(
            "kickoff"
          );
        }

        if (scoreIncreased) {
          let title =
            "Goal — score update";

          const homeScored =
            currentHomeScore >
            previousHomeScore;

          const awayScored =
            currentAwayScore >
            previousAwayScore;

          if (
            homeScored &&
            !awayScored
          ) {
            title =
              `Goal — ${match.home.shortName}`;
          } else if (
            awayScored &&
            !homeScored
          ) {
            title =
              `Goal — ${match.away.shortName}`;
          }

          await sendPushNotification({
            title,
            body: scoreLine,
            url: `/match/${match.id}`,
            tag: `match-${match.id}-goal-${currentHomeScore}-${currentAwayScore}`,
          });

          notifications.push(
            "goal"
          );
        }
      }
    }

    await db
      .insert(matchState)
      .values({
        matchId: match.id,
        status: match.status,
        homeScore:
          currentHomeScore,
        awayScore:
          currentAwayScore,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target:
          matchState.matchId,
        set: {
          status: match.status,
          homeScore:
            currentHomeScore,
          awayScore:
            currentAwayScore,
          updatedAt: new Date(),
        },
      });

    return NextResponse.json({
      success: true,
      matchId: match.id,
      status: match.status,
      score: {
        home: currentHomeScore,
        away: currentAwayScore,
      },
      notifications,
      baselineCreated:
        !previousState,
    });
  } catch (error) {
    console.error(
      "Cron notification route failed:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Unable to process match notifications.",
      },
      {
        status: 500,
      }
    );
  }
}