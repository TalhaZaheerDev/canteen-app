// ============================================================================
// IN-MEMORY REPOSITORY (repositories/memoryOrderRepo.js)
// Purpose: Drop-in replacement for postgresOrderRepo that stores orders in a
//          plain JavaScript array in RAM.
// Used for: Fast unit testing (`npm test`) and zero-DB live demos.
// Contract: Exposes the exact same 5 async methods (`create`, `findAll`,
//           `findById`, `update`, `remove`) as postgresOrderRepo.
// ============================================================================

export function makeMemoryOrderRepo() {
  let orders = []; // Private in-memory storage array
  let nextId = 1;  // Simulates PostgreSQL's `SERIAL` auto-incrementing ID

  return {
    // Assigns `nextId`, increments counter, pushes to array, and returns created object
    async create(data) {
      const order = { id: nextId++, ...data };
      orders.push(order);
      return order;
    },

    // Returns all stored orders
    async findAll() {
      return orders;
    },

    // Finds order with matching numeric `id` (or returns `undefined`)
    async findById(id) {
      return orders.find((o) => o.id === id);
    },

    // Finds index of order `id`; returns `undefined` if missing, otherwise replaces & returns it
    async update(id, data) {
      const index = orders.findIndex((o) => o.id === id);
      if (index === -1) return undefined;
      orders[index] = { id, ...data };
      return orders[index];
    },

    // Finds the order first so it can be returned (matching SQL `RETURNING *`),
    // then filters it out of the array. Returns `undefined` if not found.
    async remove(id) {
      const order = orders.find((o) => o.id === id);
      orders = orders.filter((o) => o.id !== id);
      return order;
    },
  };
}