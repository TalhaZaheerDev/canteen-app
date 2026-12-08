// Same five functions as the PostgreSQL repository, but stored in an array.
export function makeMemoryOrderRepo() {
  let orders = [];
  let nextId = 1;

  return {
    async create(data) {
      const order = { id: nextId++, ...data };
      orders.push(order);
      return order;
    },
    async findAll() {
      return orders;
    },
    async findById(id) {
      return orders.find((o) => o.id === id);
    },
    async update(id, data) {
      const index = orders.findIndex((o) => o.id === id);
      if (index === -1) return undefined;
      orders[index] = { id, ...data };
      return orders[index];
    },
    async remove(id) {
      const order = orders.find((o) => o.id === id);
      orders = orders.filter((o) => o.id !== id);
      return order;
    },
  };
}
