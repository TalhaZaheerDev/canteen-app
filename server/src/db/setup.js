// ============================================================================
// DATABASE BOOTSTRAP SCRIPT (setup.js)
// Purpose: One-time setup script that creates the PostgreSQL database (if it
//          does not already exist) and creates the `orders` table from schema.sql.
// Connection details (PGHOST, PGUSER, PGPASSWORD, PGDATABASE, PGPORT) are read
// automatically by `pg` from your `.env` file / environment variables.
// ============================================================================

import { readFile } from 'node:fs/promises';
import pg from 'pg';

// Read the target database name from the PGDATABASE environment variable
const name = process.env.PGDATABASE;

// Step 1: Connect to PostgreSQL's built-in maintenance database (`postgres`)
// because you cannot create a database while connected to a DB that doesn't exist yet.
const admin = new pg.Client({ database: 'postgres' });
await admin.connect();

// Query PostgreSQL's system catalog (`pg_database`) to check if our DB exists.
// Using `$1` parameterized query avoids SQL injection on the lookup.
const found = await admin.query('SELECT 1 FROM pg_database WHERE datname = $1', [name]);

// If rowCount is 0, the database doesn't exist yet -> create it.
if (found.rowCount === 0) await admin.query(`CREATE DATABASE "${name}"`);

// Close the temporary admin connection cleanly
await admin.end();

// Step 2: Now connect directly to our target database (`PGDATABASE`)
const db = new pg.Client();
await db.connect();

// Read `schema.sql` relative to this file (`import.meta.url`) and execute its SQL
await db.query(await readFile(new URL('./schema.sql', import.meta.url), 'utf8'));

// Close the connection and confirm completion
await db.end();

console.log(`Database "${name}" is ready.`);