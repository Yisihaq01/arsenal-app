import { createEvents } from "ics";

import { getUpcomingFixtures } from "@/lib/api/football-data";

function competitionName(
  competition:
    | "PL"
    | "FAC"
    | "CL"
    | "EL"
    | "EFL"
): string {
  switch (competition) {
    case "PL":
      return "Premier League";

    case "FAC":
      return "FA Cup";

    case "CL":
      return "Champions League";

    case "EL":
      return "Europa League";

    case "EFL":
      return "EFL Cup";
  }
}

export async function GET() {
  try {
    const fixtures =
      await getUpcomingFixtures();

    const events = fixtures.map(
      (match) => {
        const kickoff =
          new Date(match.utcKickoff);

        return {
          title:
            `${match.home.shortName} vs ${match.away.shortName}`,

          start: [
            kickoff.getUTCFullYear(),
            kickoff.getUTCMonth() + 1,
            kickoff.getUTCDate(),
            kickoff.getUTCHours(),
            kickoff.getUTCMinutes(),
          ] as [
            number,
            number,
            number,
            number,
            number
          ],

          startInputType:
            "utc" as const,

          startOutputType:
            "utc" as const,

          duration: {
            hours: 2,
          },

          location:
            match.venue ??
            "Venue to be confirmed",

          description:
            `${competitionName(match.competition)} fixture\n` +
            `${match.home.name} vs ${match.away.name}`,

          categories: [
            "Arsenal",
            "Football",
            competitionName(
              match.competition
            ),
          ],
        };
      }
    );

    const {
      error,
      value,
    } = createEvents(events);

    if (error || !value) {
      console.error(
        "Unable to generate calendar:",
        error
      );

      return Response.json(
        {
          error:
            "Unable to generate calendar.",
        },
        {
          status: 500,
        }
      );
    }

    return new Response(
      value,
      {
        status: 200,
        headers: {
          "Content-Type":
            "text/calendar; charset=utf-8",

          "Content-Disposition":
            'attachment; filename="arsenal-fixtures.ics"',

          "Cache-Control":
            "public, s-maxage=300, stale-while-revalidate=60",
        },
      }
    );
  } catch (error) {
    console.error(
      "Calendar export failed:",
      error
    );

    return Response.json(
      {
        error:
          "Unable to export fixtures.",
      },
      {
        status: 500,
      }
    );
  }
}