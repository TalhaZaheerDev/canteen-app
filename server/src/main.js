// MAIN: the only place where all the layers are connected.
import express from 'express';
import pg from 'pg';
import { makePostgresOrderRepo } from './repositories/postgresOrderRepo.js';
import { makeMemoryOrderRepo } from './repositories/memoryOrderRepo.js';
import { makeOrderUseCases } from './usecases/orderUseCases.js';
import { makeOrderController } from './http/orderController.js';
import { makeOrderRoutes } from './http/orderRoutes.js';
import { errorHandler } from './http/errorHandler.js';

// DEMO: swap the database by switching the comment on these two lines.
const repo = makePostgresOrderRepo(new pg.Pool());
// const repo = makeMemoryOrderRepo();

const app = express();
app.use(express.json());
app.use('/api/orders', makeOrderRoutes(makeOrderController(makeOrderUseCases(repo))));
app.use(errorHandler);

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`API running on http://localhost:${port}/api/orders`));
