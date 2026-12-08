// ============================================================================
// CENTRALIZED ERROR HANDLER (http/errorHandler.js)
// Purpose: Express 4-argument error middleware. Catches errors thrown anywhere
//          in async routes/usecases/domain and converts them into clean JSON
//          responses with honest HTTP status codes.
// ============================================================================

import { ValidationError, NotFoundError } from '../domain/order.js';

export function errorHandler(err, req, res, next) {
  // Default to 500 Internal Server Error unless err already has a status (e.g., malformed JSON 400)
  let status = err.status || 500;

  // Map domain-specific errors to client HTTP status codes
  if (err instanceof ValidationError) status = 400; // Bad Request (invalid student/item/qty/status)
  if (err instanceof NotFoundError) status = 404;   // Not Found (missing or invalid ID)

  // Log unexpected server bugs to console, but hide internal details from the API client
  if (status === 500) console.error(err);

  res.status(status).json({
    error: status === 500 ? 'Something went wrong' : err.message,
  });
}