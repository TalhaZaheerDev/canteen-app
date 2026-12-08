// ROUTES: URL + HTTP method -> controller function.
import { Router } from 'express';

export function makeOrderRoutes(controller) {
  const router = Router();
  router.post('/', controller.create);
  router.get('/', controller.list);
  router.get('/:id', controller.get);
  router.put('/:id', controller.update);
  router.delete('/:id', controller.remove);
  return router;
}
