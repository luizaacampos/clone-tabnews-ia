import { Pool } from "pg";

const connection = process.env.DATABASE_URL
  ? { connectionString: process.env.DATABASE_URL, ssl: true }
  : {
      host: process.env.POSTGRES_HOST ?? "127.0.0.1",
      port: Number(process.env.POSTGRES_PORT ?? 5432),
      user: process.env.POSTGRES_USER,
      password: process.env.POSTGRES_PASSWORD,
      database: process.env.POSTGRES_DB,
    };

const pool = new Pool({
  ...connection,
  connectionTimeoutMillis: 3000,
});

export async function GET() {
  const {
    rows: [database],
  } = await pool.query(`
    SELECT split_part(current_setting('server_version'), ' ', 1) AS version,
           current_setting('max_connections')::int AS max_connections,
           count(*)::int AS opened_connections
      FROM pg_stat_activity
     WHERE datname = current_database() AND backend_type = 'client backend'
  `);

  return Response.json(
    {
      updated_at: new Date().toISOString(),
      dependencies: { database },
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
