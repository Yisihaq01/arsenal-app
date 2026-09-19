import {
  CACHE_TAGS,
  getRevalidateSeconds,
  matchCacheTag,
} from "@/lib/cache";

import type {
  Competition,
  Match,
  MatchStatus,
  Player,
  TableRow,
  Team,
} from "@/lib/types";

const API_BASE_URL =
  "https://api.football-data.org/v4";

const ARSENAL_TEAM_ID = Number(
  process.env.ARSENAL_TEAM_ID ?? 57
);

type ApiTeam = {
  id: number;
  name: string;
  shortName: string;
  tla: string;
  crest: string;
};

type ApiMatch = {
  id: number;
  utcDate: string;
  status: string;
  minute?: number | null;
  venue?: string | null;

  competition: {
    id: number;
    name: string;
    code: string;
  };

  homeTeam: ApiTeam;
  awayTeam: ApiTeam;

  score: {
    fullTime: {
      home: number | null;
      away: number | null;
    };

    halfTime: {
      home: number | null;
      away: number | null;
    };
  };
};

type ApiMatchesResponse = {
  matches: ApiMatch[];
};

type ApiHeadToHeadResponse = {
  matches: ApiMatch[];
};

export type HeadToHeadMatch = {
  id: number;
  utcKickoff: string;
  competition: string;

  home: Team;
  away: Team;

  score: {
    home: number | null;
    away: number | null;
  };
};

type ApiStandingRow = {
  position: number;
  team: ApiTeam;
  playedGames: number;
  form: string | null;
  won: number;
  draw: number;
  lost: number;
  points: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
};

type ApiStandingsResponse = {
  standings: {
    type: string;
    table: ApiStandingRow[];
  }[];
};

type ApiSquadPlayer = {
  id: number;
  name: string;
  position: string | null;
  shirtNumber: number | null;
};

type ApiTeamResponse = {
  id: number;
  name: string;
  squad: ApiSquadPlayer[];
};

async function footballFetch<T>(
  path: string,
  isLive = false,
  tags: string[] = []
): Promise<T> {
  const token =
    process.env.FOOTBALL_DATA_TOKEN;

  if (!token) {
    throw new Error(
      "FOOTBALL_DATA_TOKEN is missing. Add it to your .env.local file."
    );
  }

  const response = await fetch(
    `${API_BASE_URL}${path}`,
    {
      headers: {
        "X-Auth-Token": token,
      },

      next: {
        revalidate:
          getRevalidateSeconds(
            isLive
          ),
        tags,
      },
    }
  );

  if (!response.ok) {
    throw new Error(
      `football-data.org request failed: ${response.status} ${response.statusText}`
    );
  }

  return response.json() as Promise<T>;
}

function mapTeam(
  team: ApiTeam
): Team {
  return {
    id: team.id,
    name: team.name,
    shortName: team.shortName,
    tla: team.tla,
    crestUrl: team.crest,
  };
}

function mapStatus(
  status: string
): MatchStatus {
  switch (status) {
    case "LIVE":
      return "LIVE";

    case "IN_PLAY":
      return "IN_PLAY";

    case "PAUSED":
      return "PAUSED";

    case "FINISHED":
      return "FINISHED";

    case "POSTPONED":
    case "SUSPENDED":
      return "POSTPONED";

    case "CANCELLED":
      return "CANCELED";

    case "SCHEDULED":
    case "TIMED":
    default:
      return "SCHEDULED";
  }
}

function mapCompetition(
  code: string
): Competition | null {
  switch (code) {
    case "PL":
      return "PL";

    case "FAC":
      return "FAC";

    case "CL":
      return "CL";

    case "EL":
      return "EL";

    case "FLC":
      return "EFL";

    default:
      return null;
  }
}

function mapMatch(
  match: ApiMatch
): Match | null {
  const competition =
    mapCompetition(
      match.competition.code
    );

  if (!competition) {
    return null;
  }

  const halfTimeHome =
    match.score.halfTime.home;

  const halfTimeAway =
    match.score.halfTime.away;

  return {
    id: match.id,

    competition,

    utcKickoff:
      match.utcDate,

    status:
      mapStatus(
        match.status
      ),

    minute:
      match.minute ??
      undefined,

    venue:
      match.venue ??
      undefined,

    home:
      mapTeam(
        match.homeTeam
      ),

    away:
      mapTeam(
        match.awayTeam
      ),

    score: {
      home:
        match.score.fullTime.home,

      away:
        match.score.fullTime.away,

      ...(halfTimeHome !== null &&
      halfTimeAway !== null
        ? {
            halfTime: {
              home:
                halfTimeHome,

              away:
                halfTimeAway,
            },
          }
        : {}),
    },
  };
}

function mapMatches(
  matches: ApiMatch[]
): Match[] {
  return matches
    .map(mapMatch)
    .filter(
      (
        match
      ): match is Match =>
        match !== null
    );
}

export async function getUpcomingFixtures(): Promise<
  Match[]
> {
  const data =
    await footballFetch<ApiMatchesResponse>(
      `/teams/${ARSENAL_TEAM_ID}/matches?status=SCHEDULED`,
      false,
      [CACHE_TAGS.fixtures]
    );

  return mapMatches(
    data.matches
  )
    .sort(
      (a, b) =>
        new Date(
          a.utcKickoff
        ).getTime() -
        new Date(
          b.utcKickoff
        ).getTime()
    )
    .slice(0, 10);
}

export async function getNextMatch(): Promise<
  Match | null
> {
  const fixtures =
    await getUpcomingFixtures();

  return fixtures[0] ?? null;
}

export async function getRecentResults(): Promise<
  Match[]
> {
  const data =
    await footballFetch<ApiMatchesResponse>(
      `/teams/${ARSENAL_TEAM_ID}/matches?status=FINISHED`,
      false,
      [CACHE_TAGS.results]
    );

  return mapMatches(
    data.matches
  )
    .sort(
      (a, b) =>
        new Date(
          b.utcKickoff
        ).getTime() -
        new Date(
          a.utcKickoff
        ).getTime()
    )
    .slice(0, 10);
}

export async function getTable(): Promise<
  TableRow[]
> {
  const data =
    await footballFetch<ApiStandingsResponse>(
      "/competitions/PL/standings",
      false,
      [CACHE_TAGS.table]
    );

  const totalStandings =
    data.standings.find(
      (standing) =>
        standing.type ===
        "TOTAL"
    );

  if (!totalStandings) {
    return [];
  }

  return totalStandings.table.map(
    (row) => ({
      position:
        row.position,

      team:
        mapTeam(
          row.team
        ),

      played:
        row.playedGames,

      won:
        row.won,

      draw:
        row.draw,

      lost:
        row.lost,

      gf:
        row.goalsFor,

      ga:
        row.goalsAgainst,

      gd:
        row.goalDifference,

      points:
        row.points,

      form: row.form
        ? row.form
            .split(",")
            .filter(
              (
                result
              ): result is
                | "W"
                | "D"
                | "L" =>
                result ===
                  "W" ||
                result ===
                  "D" ||
                result ===
                  "L"
            )
        : [],
    })
  );
}

export async function getSquad(): Promise<
  Player[]
> {
  const data =
    await footballFetch<ApiTeamResponse>(
      `/teams/${ARSENAL_TEAM_ID}`,
      false,
      [CACHE_TAGS.squad]
    );

  return data.squad.map(
    (player) => ({
      id:
        player.id,

      name:
        player.name,

      position:
        mapPlayerPosition(
          player.position
        ),

      shirtNumber:
        player.shirtNumber ??
        undefined,

      status:
        "AVAILABLE",
    })
  );
}

function mapPlayerPosition(
  position: string | null
): Player["position"] {
  switch (position) {
    case "Goalkeeper":
      return "GK";

    case "Defence":
    case "Defender":
      return "DEF";

    case "Midfield":
    case "Midfielder":
      return "MID";

    case "Offence":
    case "Forward":
    case "Attacker":
      return "FWD";

    default:
      return "MID";
  }
}

export async function getMatchById(
  matchId: number,
  isLive = false
): Promise<Match | null> {
  const data =
    await footballFetch<ApiMatch>(
      `/matches/${matchId}`,
      isLive,
      [
        matchCacheTag(
          matchId
        ),
      ]
    );

  return mapMatch(data);
}

export async function getHeadToHead(
  matchId: number
): Promise<HeadToHeadMatch[]> {
  const data =
    await footballFetch<ApiHeadToHeadResponse>(
      `/matches/${matchId}/head2head?limit=10`,
      false,
      [
        matchCacheTag(
          matchId
        ),
      ]
    );

  return data.matches
    .filter(
      (match) =>
        match.status ===
        "FINISHED"
    )
    .map((match) => ({
      id:
        match.id,

      utcKickoff:
        match.utcDate,

      competition:
        match.competition.name,

      home:
        mapTeam(
          match.homeTeam
        ),

      away:
        mapTeam(
          match.awayTeam
        ),

      score: {
        home:
          match.score
            .fullTime.home,

        away:
          match.score
            .fullTime.away,
      },
    }))
    .sort(
      (a, b) =>
        new Date(
          b.utcKickoff
        ).getTime() -
        new Date(
          a.utcKickoff
        ).getTime()
    )
    .slice(0, 5);
}