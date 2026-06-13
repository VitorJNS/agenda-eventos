import pg from "pg";

import { env } from "../config/env.js";

const { Pool } = pg;

function getSslConfig(connectionString) {
  if (connectionString.includes("localhost") || connectionString.includes("127.0.0.1")) {
    return false;
  }

  return {
    rejectUnauthorized: false,
  };
}

export const pool = new Pool({
  connectionString: env.databaseUrl,
  ssl: getSslConfig(env.databaseUrl),
});
