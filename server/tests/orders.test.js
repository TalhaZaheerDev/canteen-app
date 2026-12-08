// Tests the business logic with no server and no database.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeOrderUseCases } from '../src/usecases/orderUseCases.js';
import { makeMemoryOrderRepo } from '../src/repositories/memoryOrderRepo.js';

test('a new order starts as pending', async () => {
  const app = makeOrderUseCases(makeMemoryOrderRepo());
  const order = await app.createOrder({ student: 'Ali', item: 'Burger', quantity: 1 });
  assert.equal(order.status, 'pending');
});

test('quantity cannot be zero', async () => {
  const app = makeOrderUseCases(makeMemoryOrderRepo());
  await assert.rejects(app.createOrder({ student: 'Ali', item: 'Burger', quantity: 0 }));
});
