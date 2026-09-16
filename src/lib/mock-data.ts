import type { Match, Player, TableRow, Team } from "@/lib/types";

const ARSENAL: Team = {
  id: 57,
  name: "Arsenal FC",
  shortName: "Arsenal",
  tla: "ARS",
  crestUrl: "https://crests.football-data.org/57.png",
};

const MAN_CITY: Team = {
  id: 65,
  name: "Manchester City FC",
  shortName: "Man City",
  tla: "MCI",
  crestUrl: "https://crests.football-data.org/65.png",
};

const LIVERPOOL: Team = {
  id: 64,
  name: "Liverpool FC",
  shortName: "Liverpool",
  tla: "LIV",
  crestUrl: "https://crests.football-data.org/64.png",
};

const CHELSEA: Team = {
  id: 61,
  name: "Chelsea FC",
  shortName: "Chelsea",
  tla: "CHE",
  crestUrl: "https://crests.football-data.org/61.png",
};

const TOTTENHAM: Team = {
  id: 73,
  name: "Tottenham Hotspur FC",
  shortName: "Tottenham",
  tla: "TOT",
  crestUrl: "https://crests.football-data.org/73.png",
};

const NEWCASTLE: Team = {
  id: 67,
  name: "Newcastle United FC",
  shortName: "Newcastle",
  tla: "NEW",
  crestUrl: "https://crests.football-data.org/67.png",
};

const BRIGHTON: Team = {
  id: 397,
  name: "Brighton & Hove Albion FC",
  shortName: "Brighton",
  tla: "BHA",
  crestUrl: "https://crests.football-data.org/397.png",
};

const ASTON_VILLA: Team = {
  id: 58,
  name: "Aston Villa FC",
  shortName: "Aston Villa",
  tla: "AVL",
  crestUrl: "https://crests.football-data.org/58.png",
};

export const MOCK_MATCH: Match = {
  id: 1001,
  competition: "PL",
  utcKickoff: "2026-09-20T15:30:00Z",
  status: "SCHEDULED",
  venue: "Emirates Stadium",

  home: ARSENAL,
  away: MAN_CITY,

  score: {
    home: null,
    away: null,
  },
};

export const MOCK_FIXTURES: Match[] = [
  MOCK_MATCH,

  {
    id: 1002,
    competition: "PL",
    utcKickoff: "2026-09-27T14:00:00Z",
    status: "SCHEDULED",
    venue: "Anfield",

    home: LIVERPOOL,
    away: ARSENAL,

    score: {
      home: null,
      away: null,
    },
  },

  {
    id: 1003,
    competition: "PL",
    utcKickoff: "2026-10-04T16:30:00Z",
    status: "SCHEDULED",
    venue: "Emirates Stadium",

    home: ARSENAL,
    away: CHELSEA,

    score: {
      home: null,
      away: null,
    },
  },

  {
    id: 1004,
    competition: "PL",
    utcKickoff: "2026-10-18T15:30:00Z",
    status: "SCHEDULED",
    venue: "Tottenham Hotspur Stadium",

    home: TOTTENHAM,
    away: ARSENAL,

    score: {
      home: null,
      away: null,
    },
  },
];

export const MOCK_RESULTS: Match[] = [
  {
    id: 2001,
    competition: "PL",
    utcKickoff: "2026-09-12T14:00:00Z",
    status: "FINISHED",
    venue: "Emirates Stadium",

    home: ARSENAL,
    away: NEWCASTLE,

    score: {
      home: 3,
      away: 1,
      halfTime: {
        home: 1,
        away: 1,
      },
    },
  },

  {
    id: 2002,
    competition: "PL",
    utcKickoff: "2026-08-30T16:30:00Z",
    status: "FINISHED",
    venue: "Amex Stadium",

    home: BRIGHTON,
    away: ARSENAL,

    score: {
      home: 0,
      away: 2,
      halfTime: {
        home: 0,
        away: 1,
      },
    },
  },

  {
    id: 2003,
    competition: "PL",
    utcKickoff: "2026-08-23T15:30:00Z",
    status: "FINISHED",
    venue: "Emirates Stadium",

    home: ARSENAL,
    away: ASTON_VILLA,

    score: {
      home: 2,
      away: 2,
      halfTime: {
        home: 1,
        away: 0,
      },
    },
  },

  {
    id: 2004,
    competition: "PL",
    utcKickoff: "2026-08-16T14:00:00Z",
    status: "FINISHED",
    venue: "Stamford Bridge",

    home: CHELSEA,
    away: ARSENAL,

    score: {
      home: 1,
      away: 2,
      halfTime: {
        home: 1,
        away: 1,
      },
    },
  },
];

export const MOCK_TABLE: TableRow[] = [
  {
    position: 1,
    team: ARSENAL,
    played: 4,
    won: 3,
    draw: 1,
    lost: 0,
    gf: 9,
    ga: 4,
    gd: 5,
    points: 10,
    form: ["W", "W", "D", "W"],
  },

  {
    position: 2,
    team: MAN_CITY,
    played: 4,
    won: 3,
    draw: 0,
    lost: 1,
    gf: 10,
    ga: 5,
    gd: 5,
    points: 9,
    form: ["W", "W", "L", "W"],
  },

  {
    position: 3,
    team: LIVERPOOL,
    played: 4,
    won: 2,
    draw: 2,
    lost: 0,
    gf: 8,
    ga: 4,
    gd: 4,
    points: 8,
    form: ["D", "W", "W", "D"],
  },

  {
    position: 4,
    team: CHELSEA,
    played: 4,
    won: 2,
    draw: 1,
    lost: 1,
    gf: 7,
    ga: 5,
    gd: 2,
    points: 7,
    form: ["W", "L", "D", "W"],
  },

  {
    position: 5,
    team: TOTTENHAM,
    played: 4,
    won: 2,
    draw: 0,
    lost: 2,
    gf: 6,
    ga: 6,
    gd: 0,
    points: 6,
    form: ["L", "W", "W", "L"],
  },

  {
    position: 6,
    team: NEWCASTLE,
    played: 4,
    won: 1,
    draw: 1,
    lost: 2,
    gf: 5,
    ga: 7,
    gd: -2,
    points: 4,
    form: ["D", "L", "W", "L"],
  },
];

export const MOCK_SQUAD: Player[] = [
  {
    id: 1,
    name: "David Raya",
    position: "GK",
    shirtNumber: 1,
    status: "AVAILABLE",
  },

  {
    id: 2,
    name: "William Saliba",
    position: "DEF",
    shirtNumber: 2,
    status: "AVAILABLE",
  },

  {
    id: 3,
    name: "Gabriel Magalhães",
    position: "DEF",
    shirtNumber: 6,
    status: "AVAILABLE",
  },

  {
    id: 4,
    name: "Ben White",
    position: "DEF",
    shirtNumber: 4,
    status: "INJURED",
  },

  {
    id: 5,
    name: "Jurriën Timber",
    position: "DEF",
    shirtNumber: 12,
    status: "AVAILABLE",
  },

  {
    id: 6,
    name: "Martin Ødegaard",
    position: "MID",
    shirtNumber: 8,
    status: "AVAILABLE",
  },

  {
    id: 7,
    name: "Declan Rice",
    position: "MID",
    shirtNumber: 41,
    status: "AVAILABLE",
  },

  {
    id: 8,
    name: "Mikel Merino",
    position: "MID",
    shirtNumber: 23,
    status: "AVAILABLE",
  },

  {
    id: 9,
    name: "Bukayo Saka",
    position: "FWD",
    shirtNumber: 7,
    status: "AVAILABLE",
  },

  {
    id: 10,
    name: "Gabriel Martinelli",
    position: "FWD",
    shirtNumber: 11,
    status: "AVAILABLE",
  },

  {
    id: 11,
    name: "Kai Havertz",
    position: "FWD",
    shirtNumber: 29,
    status: "INJURED",
  },

  {
    id: 12,
    name: "Leandro Trossard",
    position: "FWD",
    shirtNumber: 19,
    status: "AVAILABLE",
  },
];
