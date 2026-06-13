import { env } from "./config/env.js";
import { pool } from "./db/pool.js";
import { createApp } from "./app.js";

const app = createApp();

const server = app.listen(env.port, () => {
  console.log(`API running on http://127.0.0.1:${env.port}`);
});

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

async function shutdown() {
  server.close(async () => {
    await pool.end();
    process.exit(0);
  });
}
