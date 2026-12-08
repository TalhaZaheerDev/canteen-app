// ============================================================================
// HTTP ROUTES (http/orderRoutes.js)
// Purpose: Maps RESTful URL paths + HTTP verbs to controller handler methods.
// Note: Mounted at `/api/orders` in main.js, so `'/'` here means `/api/orders`
//       and `'/:id'` means `/api/orders/:id`.
// ============================================================================

import { Router } from 'express';

export function makeOrderRoutes(controller) {
  const router = Router();

  router.post('/', controller.create);      // POST   /api/orders     -> Create order
  router.get('/', controller.list);         // GET    /api/orders     -> List all orders
  router.get('/:id', controller.get);       // GET    /api/orders/:id -> Get single order
  router.put('/:id', controller.update);    // PUT    /api/orders/:id -> Update order
  router.delete('/:id', controller.remove); // DELETE /api/orders/:id -> Cancel/delete order

  return router;
}