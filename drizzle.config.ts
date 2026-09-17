import {
    config,
  } from "dotenv";
  
  import {
    defineConfig,
  } from "drizzle-kit";
  
  config({
    path: ".env.local",
  });
  
  const databaseUrl =
    process.env.TURSO_DATABASE_URL;
  
  const authToken =
    process.env.TURSO_AUTH_TOKEN;
  
  if (!databaseUrl) {
    throw new Error(
      "TURSO_DATABASE_URL is missing."
    );
  }
  
  if (!authToken) {
    throw new Error(
      "TURSO_AUTH_TOKEN is missing."
    );
  }
  
  export default defineConfig({
    schema:
      "./src/db/schema.ts",
  
    out:
      "./drizzle",
  
    dialect:
      "turso",
  
    dbCredentials: {
      url:
        databaseUrl,
  
      authToken,
    },
  });