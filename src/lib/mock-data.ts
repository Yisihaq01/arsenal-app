import type { Match } from "@/lib/types";

export const MOCK_MATCH: Match = {
  id: 1001,
  competition: "PL",
  utcKickoff: "2026-09-20T15:30:00Z",
  status: "SCHEDULED",
  venue: "Emirates Stadium",

  home: {
    id: 57,
    name: "Arsenal FC",
    shortName: "Arsenal",
    tla: "ARS",
    crestUrl: "https://crests.football-data.org/57.png",
  },

  away: {
    id: 65,
    name: "Manchester City FC",
    shortName: "Man City",
    tla: "MCI",
    crestUrl: "https://crests.football-data.org/65.png",
  },

  score: {
    home: null,
    away: null,
  },
};