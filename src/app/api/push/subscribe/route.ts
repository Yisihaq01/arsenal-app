import { NextResponse } from "next/server";

import { db } from "@/db/client";
import { pushSubscriptions } from "@/db/schema";

type PushSubscriptionBody = {
  endpoint: string;
  keys: {
    p256dh: string;
    auth: string;
  };
};

export async function POST(request: Request) {
  try {
    const subscription =
      (await request.json()) as PushSubscriptionBody;

    if (
      !subscription.endpoint ||
      !subscription.keys?.p256dh ||
      !subscription.keys?.auth
    ) {
      return NextResponse.json(
        {
          error: "Invalid push subscription",
        },
        {
          status: 400,
        }
      );
    }

    await db
      .insert(pushSubscriptions)
      .values({
        endpoint: subscription.endpoint,
        p256dh: subscription.keys.p256dh,
        auth: subscription.keys.auth,
        createdAt: new Date(),
      })
      .onConflictDoUpdate({
        target: pushSubscriptions.endpoint,
        set: {
          p256dh: subscription.keys.p256dh,
          auth: subscription.keys.auth,
        },
      });

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(
      "Failed to save push subscription:",
      error
    );

    return NextResponse.json(
      {
        error: "Unable to save push subscription",
      },
      {
        status: 500,
      }
    );
  }
}