export type Competition = "PL" | "FAC" | "CL" | "EL" | "EFL";

export type MatchStatus =
  | "SCHEDULED"
  | "LIVE"
  | "IN_PLAY"
  | "PAUSED"
  | "FINISHED"
  | "POSTPONED"
  | "CANCELED";

export interface Team {
  id: number;
  name: string;
  shortName: string;
  tla: string;
  crestUrl: string;
}

export interface MatchEvent {
  minute: number;
  type:
    | "GOAL"
    | "OWN_GOAL"
    | "PENALTY"
    | "YELLOW"
    | "RED"
    | "SUB";
  team: "HOME" | "AWAY";
  player: string;
  assist?: string;
  scoreAfter?: {
    home: number;
    away: number;
  };
}

export interface Match {
  id: number;
  competition: Competition;
  utcKickoff: string;
  status: MatchStatus;
  minute?: number;
  venue?: string;
  home: Team;
  away: Team;
  score: {
    home: number | null;
    away: number | null;
    halfTime?: {
      home: number;
      away: number;
    };
  };
  events?: MatchEvent[];
}

export interface TableRow {
  position: number;
  team: Team;
  played: number;
  won: number;
  draw: number;
  lost: number;
  gf: number;
  ga: number;
  gd: number;
  points: number;
  form: ("W" | "D" | "L")[];
}

export interface Player {
  id: number;
  name: string;
  position: "GK" | "DEF" | "MID" | "FWD";
  shirtNumber?: number;
  status?: "AVAILABLE" | "INJURED" | "SUSPENDED";
}