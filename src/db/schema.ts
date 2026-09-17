import {
    integer,
    sqliteTable,
    text,
  } from "drizzle-orm/sqlite-core";
  
  export const pushSubscriptions =
    sqliteTable(
      "push_subscriptions",
      {
        id: integer("id")
          .primaryKey({
            autoIncrement: true,
          }),
  
        endpoint: text("endpoint")
          .notNull()
          .unique(),
  
        p256dh: text("p256dh")
          .notNull(),
  
        auth: text("auth")
          .notNull(),
  
        createdAt: integer(
          "created_at",
          {
            mode: "timestamp",
          }
        )
          .notNull()
          .$defaultFn(
            () => new Date()
          ),
      }
    );
  
  export const matchState =
    sqliteTable(
      "match_state",
      {
        matchId: integer(
          "match_id"
        ).primaryKey(),
  
        status: text(
          "status"
        ).notNull(),
  
        homeScore: integer(
          "home_score"
        ),
  
        awayScore: integer(
          "away_score"
        ),
  
        updatedAt: integer(
          "updated_at",
          {
            mode: "timestamp",
          }
        )
          .notNull()
          .$defaultFn(
            () => new Date()
          ),
      }
    );