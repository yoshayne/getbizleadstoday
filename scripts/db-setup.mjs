import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import pg from "pg";

const { Pool } = pg;

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error("DATABASE_URL is not set");
  process.exit(1);
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const schemaPath = path.join(__dirname, "..", "db", "schema.sql");
const schema = readFileSync(schemaPath, "utf8");

const pool = new Pool({
  connectionString,
  ssl: connectionString.includes("railway.internal") ? false : { rejectUnauthorized: false },
});

try {
  await pool.query(schema);
  console.log("Database schema applied successfully.");
} catch (err) {
  console.error("Failed to apply schema:", err);
  process.exitCode = 1;
} finally {
  await pool.end();
}
