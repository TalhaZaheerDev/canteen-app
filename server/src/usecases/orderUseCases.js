// ============================================================================
// USE CASES LAYER (usecases/orderUseCases.js)
// Purpose: Application-specific workflows (Create, List, Get, Update, Delete).
// Key Pattern: Dependency Injection — receives `repo` as an argument from main.js
//              (or a test), so it never knows whether PostgreSQL or RAM is used.
// ============================================================================

import { makeOrder, NotFoundError } from '../domain/order.js';

export function makeOrderUseCases(repo) {
  // Helper guard: if a repository lookup/update/delete returns undefined/null
  // (meaning no row matched that ID), throw NotFoundError -> becomes HTTP 404.
  const found = (order) => {
    if (!order) throw new NotFoundError('Order not found');
    return order;
  };

  return {
    // 1. CREATE: Force initial status to 'pending' regardless of what client sent,
    //    validate rules via `makeOrder`, then save via `repo.create`.
    createOrder: async (data) => repo.create(makeOrder({ ...data, status: 'pending' })),

    // 2. LIST: Retrieve all orders from whichever repository was injected.
    listOrders: async () => repo.findAll(),

    // 3. GET ONE: Fetch by ID; throw NotFoundError if missing.
    getOrder: async (id) => found(await repo.findById(id)),

    // 4. UPDATE: Validate the incoming replacement fields with `makeOrder(data)`,
    //    attempt update in repository, and throw NotFoundError if ID didn't exist.
    updateOrder: async (id, data) => found(await repo.update(id, makeOrder(data))),

    // 5. DELETE: Remove by ID and verify an order was actually deleted (404 if not).
    deleteOrder: async (id) => found(await repo.remove(id)),
  };
}