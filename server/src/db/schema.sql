-- ============================================================================
-- DATABASE SCHEMA (schema.sql)
-- Purpose: Defines the structure and database-level safety constraints for the
--          `orders` table in PostgreSQL.
-- Executed by: setup.js (via `npm run db:setup`)
-- ============================================================================

CREATE TABLE IF NOT EXISTS orders (
  -- SERIAL automatically creates an auto-incrementing 32-bit integer (1, 2, 3...)
  -- PRIMARY KEY uniquely identifies each order row and indexes it for fast lookups
  id       SERIAL PRIMARY KEY,

  -- Student name: max 50 characters, CANNOT be NULL
  student  VARCHAR(50) NOT NULL,

  -- Food/drink item name: max 50 characters, CANNOT be NULL
  item     VARCHAR(50) NOT NULL,

  -- Number of items ordered: must be an integer, CANNOT be NULL,
  -- and CHECK (quantity > 0) acts as a second safety net at the DB level
  -- (domain/order.js enforces 1..20, while Postgres blocks <= 0 even for direct SQL)
  quantity INTEGER     NOT NULL CHECK (quantity > 0),

  -- Order lifecycle state: defaults to 'pending' if omitted in raw SQL
  status   VARCHAR(20) NOT NULL DEFAULT 'pending'
);