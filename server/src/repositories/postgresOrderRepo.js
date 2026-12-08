// REPOSITORY: the only file that contains SQL.
// $1, $2 ... placeholders protect against SQL injection.
export function makePostgresOrderRepo(pool) {
  return {
    async create({ student, item, quantity, status }) {
      const { rows } = await pool.query(
        'INSERT INTO orders (student, item, quantity, status) VALUES ($1, $2, $3, $4) RETURNING *',
        [student, item, quantity, status]
      );
      return rows[0];
    },
    async findAll() {
      const { rows } = await pool.query('SELECT * FROM orders ORDER BY id');
      return rows;
    },
    async findById(id) {
      const { rows } = await pool.query('SELECT * FROM orders WHERE id = $1', [id]);
      return rows[0];
    },
    async update(id, { student, item, quantity, status }) {
      const { rows } = await pool.query(
        'UPDATE orders SET student = $1, item = $2, quantity = $3, status = $4 WHERE id = $5 RETURNING *',
        [student, item, quantity, status, id]
      );
      return rows[0];
    },
    async remove(id) {
      const { rows } = await pool.query('DELETE FROM orders WHERE id = $1 RETURNING *', [id]);
      return rows[0];
    },
  };
}
