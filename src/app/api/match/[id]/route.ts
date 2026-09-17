import { NextResponse } from "next/server";

import { getMatchById } from "@/lib/api/football-data";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(
  request: Request,
  { params }: RouteContext
) {
  const { id } = await params;

  const matchId = Number(id);

  if (!Number.isFinite(matchId)) {
    return NextResponse.json(
      {
        error: "Invalid match ID",
      },
      {
        status: 400,
      }
    );
  }

  try {
    const match =
      await getMatchById(
        matchId,
        true
      );

    if (!match) {
      return NextResponse.json(
        {
          error: "Match not found",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json(
      match
    );
  } catch (error) {
    console.error(
      "Live match request failed:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Unable to load live match data",
      },
      {
        status: 500,
      }
    );
  }
}