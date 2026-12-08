// CONTROLLER: translates HTTP requests into use case calls.
import { NotFoundError } from '../domain/order.js';

const toId = (value) => {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1 || id > 2147483647) throw new NotFoundError('Order not found');
  return id;
};

export function makeOrderController(useCases) {
  return {
    create: async (req, res) => {
      const order = await useCases.createOrder(req.body);
      res.status(201).location(`/api/orders/${order.id}`).json(order);
    },
    list: async (req, res) => res.json(await useCases.listOrders()),
    get: async (req, res) => res.json(await useCases.getOrder(toId(req.params.id))),
    update: async (req, res) => res.json(await useCases.updateOrder(toId(req.params.id), req.body)),
    remove: async (req, res) => {
      await useCases.deleteOrder(toId(req.params.id));
      res.status(204).end();
    },
  };
}
