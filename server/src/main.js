// ============================================================================
// COMPOSITION ROOT / ENTRY POINT (main.js)
// Purpose: The ONLY file that knows about every layer.
//          Creates concrete instances and wires them together from inside out:
//          Repository -> UseCases -> Controller -> Routes -> Express App.
// ============================================================================

import express from 'express';
import pg from 'pg';
import { makePostgresOrderRepo } from './repositories/postgresOrderRepo.js';
import { makeMemoryOrderRepo } from './repositories/memoryOrderRepo.js';
import { makeOrderUseCases } from './usecases/orderUseCases.js';
import { makeOrderController } from './http/orderController.js';
import { makeOrderRoutes } from './http/orderRoutes.js';
import { errorHandler } from './http/errorHandler.js';

// Swappable persistence: comment/uncomment one line to switch PostgreSQL <-> Memory
const repo = makePostgresOrderRepo(new pg.Pool());
// const repo = makeMemoryOrderRepo();

const app = express();

// Built-in middleware: parses incoming `Content-Type: application/json` bodies into `req.body`
app.use(express.json());

// Wire all layers together and mount under `/api/orders`
app.use('/api/orders', makeOrderRoutes(makeOrderController(makeOrderUseCases(repo))));

// Error-handling middleware MUST be registered AFTER all routes
app.use(errorHandler);

// Start HTTP server on configured PORT (default 4000)
const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`API running on http://localhost:${port}/api/orders`));