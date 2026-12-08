// USE CASES: what the app can do. It receives a repository from outside,
// so it does not know (or care) which database is used.
import { makeOrder, NotFoundError } from '../domain/order.js';

export function makeOrderUseCases(repo) {
  const found = (order) => {
    if (!order) throw new NotFoundError('Order not found');
    return order;
  };

  return {
    createOrder: async (data) => repo.create(makeOrder({ ...data, status: 'pending' })),
    listOrders: async () => repo.findAll(),
    getOrder: async (id) => found(await repo.findById(id)),
    updateOrder: async (id, data) => found(await repo.update(id, makeOrder(data))),
    deleteOrder: async (id) => found(await repo.remove(id)),
  };
}
