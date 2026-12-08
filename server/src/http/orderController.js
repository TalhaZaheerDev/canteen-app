// ============================================================================
// HTTP CONTROLLER (http/orderController.js)
// Purpose: Bridges HTTP (Express `req` & `res`) with pure `useCases`.
//          Extracts URL params and JSON body, invokes useCases, and picks
//          the appropriate HTTP status codes (200, 201, 204) and headers.
// ============================================================================

import { NotFoundError } from '../domain/order.js';

/**
 * Parses and validates route `:id` parameter.
 * - Rejects non-integers (e.g., "abc", "1.5"), zero/negative numbers ("0", "-3"),
 *   and numbers larger than PostgreSQL's 32-bit signed INTEGER max (2,147,483,647).
 * - Throwing NotFoundError ensures invalid IDs return a clean 404 instead of a 500 DB crash.
 */
const toId = (value) => {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1 || id > 2147483647) throw new NotFoundError('Order not found');
  return id;
};

export function makeOrderController(useCases) {
  return {
    // POST /api/orders -> 201 Created + Location header + created JSON object
    create: async (req, res) => {
      const order = await useCases.createOrder(req.body);
      res.status(201).location(`/api/orders/${order.id}`).json(order);
    },

    // GET /api/orders -> 200 OK (default Express status) + JSON array of orders
    list: async (req, res) => res.json(await useCases.listOrders()),

    // GET /api/orders/:id -> 200 OK + single order JSON
    get: async (req, res) => res.json(await useCases.getOrder(toId(req.params.id))),

    // PUT /api/orders/:id -> 200 OK + updated order JSON
    update: async (req, res) => res.json(await useCases.updateOrder(toId(req.params.id), req.body)),

    // DELETE /api/orders/:id -> 204 No Content with empty body
    remove: async (req, res) => {
      await useCases.deleteOrder(toId(req.params.id));
      res.status(204).end();
    },
  };
}