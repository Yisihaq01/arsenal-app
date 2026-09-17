import {
    getRevalidateSeconds,
    sportsDbEventCacheTag,
  } from "@/lib/cache";
  
  import type { MatchEvent } from "@/lib/types";
  
  const API_BASE_URL =
    "https://www.thesportsdb.com/api/v1/json/123";
  
  // Stores:
  // football-data match identity -> TheSportsDB event ID
  //
  // Example:
  // "brighton and hove albion|arsenal|2026-09-19"
  // -> "2494046"
  const eventIdCache = new Map<string, string>();
  
  export type SportsDbEvent = {
    idEvent: string;
    strEvent: string;
    strSport: string;
    idLeague: string;
    strLeague: string;
    strSeason: string;
  
    strHomeTeam: string;
    strAwayTeam: string;
  
    idHomeTeam: string;
    idAwayTeam: string;
  
    intHomeScore: string | null;
    intAwayScore: string | null;
  
    dateEvent: string;
    strTime: string | null;
    strTimestamp: string | null;
  
    strVenue: string | null;
    strStatus: string | null;
    strPostponed: string | null;
  };
  
  export type SportsDbLineupEntry = {
    idLineup: string;
    idEvent: string;
  
    strPosition: string | null;
    strHome: "Yes" | "No";
    strSubstitute: "Yes" | "No";
  
    intSquadNumber: string | null;
  
    idPlayer: string;
    strPlayer: string;
  
    idTeam: string;
    strTeam: string;
  
    strCutout: string | null;
    strThumb: string | null;
  };
  
  export type SportsDbTimelineEntry = {
    idTimeline: string;
    idEvent: string;
  
    strTimeline: string;
    strTimelineDetail: string | null;
  
    strHome: "Yes" | "No";
  
    idPlayer: string | null;
    strPlayer: string | null;
  
    idAssist: string | null;
    strAssist: string | null;
  
    intTime: string | null;
  
    idTeam: string | null;
    strTeam: string | null;
  
    strComment: string | null;
  };
  
  export type SportsDbStatEntry = {
    idStatistic: string;
    idEvent: string;
  
    strEvent: string;
    strStat: string;
  
    intHome: string | null;
    intAway: string | null;
  };
  
  type EventSearchResponse = {
    event: SportsDbEvent[] | null;
  };
  
  type LineupResponse = {
    lineup: SportsDbLineupEntry[] | null;
  };
  
  type TimelineResponse = {
    timeline: SportsDbTimelineEntry[] | null;
  };
  
  type StatsResponse = {
    eventstats: SportsDbStatEntry[] | null;
  };
  
  export type SportsDbMatchDetails = {
    event: SportsDbEvent;
    lineup: SportsDbLineupEntry[];
    timeline: SportsDbTimelineEntry[];
    stats: SportsDbStatEntry[];
  };
  
  async function sportsDbFetch<T>(
    path: string,
    isLive = false,
    tags: string[] = []
  ): Promise<T> {
    const response = await fetch(
      `${API_BASE_URL}/${path}`,
      {
        next: {
          revalidate:
            getRevalidateSeconds(isLive),
          tags,
        },
      }
    );
  
    if (!response.ok) {
      throw new Error(
        `TheSportsDB request failed: ${response.status} ${response.statusText}`
      );
    }
  
    return response.json() as Promise<T>;
  }
  
  function formatDate(
    date: Date
  ): string {
    return date
      .toISOString()
      .slice(0, 10);
  }
  
  function cleanTeamName(
    name: string
  ): string {
    return name
      .replace(
        /\bFootball Club\b/gi,
        ""
      )
      .replace(
        /\bAFC\b/gi,
        ""
      )
      .replace(
        /\bFC\b/gi,
        ""
      )
      .replace(
        /&/g,
        "and"
      )
      .replace(
        /\s+/g,
        " "
      )
      .trim();
  }
  
  function createEventCacheKey(
    homeTeam: string,
    awayTeam: string,
    utcKickoff: string
  ): string {
    const home =
      cleanTeamName(
        homeTeam
      ).toLowerCase();
  
    const away =
      cleanTeamName(
        awayTeam
      ).toLowerCase();
  
    const date =
      formatDate(
        new Date(
          utcKickoff
        )
      );
  
    return `${home}|${away}|${date}`;
  }
  
  export async function searchSportsDbEvent(
    homeTeam: string,
    awayTeam: string,
    utcKickoff: string
  ): Promise<SportsDbEvent | null> {
    const cacheKey =
      createEventCacheKey(
        homeTeam,
        awayTeam,
        utcKickoff
      );
  
    const cachedEventId =
      eventIdCache.get(
        cacheKey
      );
  
    // If we already know the SportsDB event ID,
    // skip the name/date search.
    if (cachedEventId) {
      return getSportsDbEvent(
        cachedEventId
      );
    }
  
    const home =
      cleanTeamName(
        homeTeam
      );
  
    const away =
      cleanTeamName(
        awayTeam
      );
  
    const eventName =
      `${home} vs ${away}`;
  
    const date =
      formatDate(
        new Date(
          utcKickoff
        )
      );
  
    const params =
      new URLSearchParams({
        e: eventName,
        d: date,
      });
  
    const data =
      await sportsDbFetch<EventSearchResponse>(
        `searchevents.php?${params.toString()}`
      );
  
    const event =
      data.event?.[0] ??
      null;
  
    if (event) {
      eventIdCache.set(
        cacheKey,
        event.idEvent
      );
    }
  
    return event;
  }
  
  export async function getSportsDbEvent(
    eventId: string
  ): Promise<SportsDbEvent | null> {
    const data =
      await sportsDbFetch<EventSearchResponse>(
        `lookupevent.php?id=${eventId}`,
        false,
        [
          sportsDbEventCacheTag(
            eventId
          ),
        ]
      );
  
    return (
      data.event?.[0] ??
      null
    );
  }
  
  export async function getSportsDbLineup(
    eventId: string,
    isLive = false
  ): Promise<SportsDbLineupEntry[]> {
    const data =
      await sportsDbFetch<LineupResponse>(
        `lookuplineup.php?id=${eventId}`,
        isLive,
        [
          sportsDbEventCacheTag(
            eventId
          ),
        ]
      );
  
    return data.lineup ?? [];
  }
  
  export async function getSportsDbTimeline(
    eventId: string,
    isLive = false
  ): Promise<SportsDbTimelineEntry[]> {
    const data =
      await sportsDbFetch<TimelineResponse>(
        `lookuptimeline.php?id=${eventId}`,
        isLive,
        [
          sportsDbEventCacheTag(
            eventId
          ),
        ]
      );
  
    return (
      data.timeline ?? []
    );
  }
  
  export async function getSportsDbStats(
    eventId: string,
    isLive = false
  ): Promise<SportsDbStatEntry[]> {
    const data =
      await sportsDbFetch<StatsResponse>(
        `lookupeventstats.php?id=${eventId}`,
        isLive,
        [
          sportsDbEventCacheTag(
            eventId
          ),
        ]
      );
  
    return (
      data.eventstats ?? []
    );
  }
  
  export async function getSportsDbMatchDetails(
    homeTeam: string,
    awayTeam: string,
    utcKickoff: string,
    isLive = false
  ): Promise<SportsDbMatchDetails | null> {
    const event =
      await searchSportsDbEvent(
        homeTeam,
        awayTeam,
        utcKickoff
      );
  
    if (!event) {
      return null;
    }
  
    const [
      lineup,
      timeline,
      stats,
    ] = await Promise.all([
      getSportsDbLineup(
        event.idEvent,
        isLive
      ),
  
      getSportsDbTimeline(
        event.idEvent,
        isLive
      ),
  
      getSportsDbStats(
        event.idEvent,
        isLive
      ),
    ]);
  
    return {
      event,
      lineup,
      timeline,
      stats,
    };
  }
  
  export function mapSportsDbTimelineToMatchEvents(
    timeline: SportsDbTimelineEntry[]
  ): MatchEvent[] {
    return timeline
      .map(
        (
          item
        ): MatchEvent | null => {
          const timelineType =
            item.strTimeline.toLowerCase();
  
          const detail =
            item.strTimelineDetail
              ?.toLowerCase() ??
            "";
  
          const team:
            | "HOME"
            | "AWAY" =
            item.strHome ===
            "Yes"
              ? "HOME"
              : "AWAY";
  
          const minute =
            Number(
              item.intTime ??
                0
            ) || 0;
  
          const player =
            item.strPlayer ??
            "Unknown player";
  
          if (
            timelineType ===
            "goal"
          ) {
            let type: MatchEvent["type"] =
              "GOAL";
  
            if (
              detail.includes(
                "own"
              )
            ) {
              type =
                "OWN_GOAL";
            } else if (
              detail.includes(
                "penalty"
              )
            ) {
              type =
                "PENALTY";
            }
  
            return {
              minute,
              type,
              team,
              player,
              assist:
                item.strAssist ||
                undefined,
            };
          }
  
          if (
            timelineType ===
            "card"
          ) {
            const type: MatchEvent["type"] =
              detail.includes(
                "red"
              )
                ? "RED"
                : "YELLOW";
  
            return {
              minute,
              type,
              team,
              player,
            };
          }
  
          if (
            timelineType ===
              "subst" ||
            timelineType ===
              "substitution"
          ) {
            return {
              minute,
              type: "SUB",
              team,
              player,
            };
          }
  
          return null;
        }
      )
      .filter(
        (
          event
        ): event is MatchEvent =>
          event !== null
      )
      .sort(
        (a, b) =>
          a.minute -
          b.minute
      );
  }