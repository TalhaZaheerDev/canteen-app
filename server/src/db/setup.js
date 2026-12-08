// Run once: creates the database and the table.
import { readFile } from 'node:fs/promises';
import pg from 'pg';

const name = process.env.PGDATABASE;

const admin = new pg.Client({ database: 'postgres' });
await admin.connect();
const found = await admin.query('SELECT 1 FROM pg_database WHERE datname = $1', [name]);
if (found.rowCount === 0) await admin.query(`CREATE DATABASE "${name}"`);
await admin.end();

const db = new pg.Client();
await db.connect();
await db.query(await readFile(new URL('./schema.sql', import.meta.url), 'utf8'));
await db.end();

console.log(`Database "${name}" is ready.`);
