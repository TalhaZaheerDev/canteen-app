// One place that turns errors into status codes.
import { ValidationError, NotFoundError } from '../domain/order.js';

export function errorHandler(err, req, res, next) {
  let status = err.status || 500;
  if (err instanceof ValidationError) status = 400;
  if (err instanceof NotFoundError) status = 404;
  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 500 ? 'Something went wrong' : err.message });
}
