// ============================================================================
// POSTGRESQL REPOSITORY (repositories/postgresOrderRepo.js)
// Purpose: Production persistence adapter. This is the ONLY file in the running
//          server that contains SQL queries.
// Security: Uses `$1, $2...` parameterized placeholders so user input is never
//           concatenated into SQL strings (prevents SQL injection).
// ============================================================================

export function makePostgresOrderRepo(pool) {
  return {
    // Insert a new order row and return the newly created record (including DB-generated `id`)
    async create({ student, item, quantity, status }) {
      const { rows } = await pool.query(
        'INSERT INTO orders (student, item, quantity, status) VALUES ($1, $2, $3, $4) RETURNING *',
        [student, item, quantity, status]
      );
      return rows[0];
    },

    // Fetch all orders sorted oldest-to-newest by ID
    async findAll() {
      const { rows } = await pool.query('SELECT * FROM orders ORDER BY id');
      return rows;
    },

    // Fetch a single order by primary key `id` (returns `undefined` if not found)
    async findById(id) {
      const { rows } = await pool.query('SELECT * FROM orders WHERE id = $1', [id]);
      return rows[0];
    },

    // Update all editable fields for order `id` and return the updated row
    // (returns `undefined` if no row had that `id`)
    async update(id, { student, item, quantity, status }) {
      const { rows } = await pool.query(
        'UPDATE orders SET student = $1, item = $2, quantity = $3, status = $4 WHERE id = $5 RETURNING *',
        [student, item, quantity, status, id]
      );
      return rows[0];
    },

    // Delete order `id` and return the deleted row (returns `undefined` if `id` didn't exist)
    async remove(id) {
      const { rows } = await pool.query('DELETE FROM orders WHERE id = $1 RETURNING *', [id]);
      return rows[0];
    },
  };
}