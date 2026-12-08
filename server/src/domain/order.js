// ============================================================================
// DOMAIN LAYER (domain/order.js)
// Purpose: The innermost circle of Clean Architecture.
//          Contains ONLY pure business rules and domain error definitions.
// Rule: ZERO imports from Express, PostgreSQL, or any outer layer.
// ============================================================================

// Allowed lifecycle states for a canteen order
export const STATUSES = ['pending', 'preparing', 'ready'];

// Custom domain error types so outer layers (like http/errorHandler.js)
// can translate them into exact HTTP status codes (400 vs 404) without
// the domain needing to know HTTP status codes exist.
export class ValidationError extends Error {}
export class NotFoundError extends Error {}

/**
 * Factory & Validator function for an Order.
 * Accepts raw input object (defaulting to `{}` if undefined is passed)
 * and guarantees that any returned order object satisfies all business rules.
 */
export function makeOrder({ student, item, quantity, status = 'pending' } = {}) {
  // Rule 1: `student` must be a string, non-empty after trimming spaces, and <= 50 chars
  if (typeof student !== 'string' || !student.trim() || student.trim().length > 50)
    throw new ValidationError('Student name is required (max 50 characters)');

  // Rule 2: `item` must be a string, non-empty after trimming spaces, and <= 50 chars
  if (typeof item !== 'string' || !item.trim() || item.trim().length > 50)
    throw new ValidationError('Item is required (max 50 characters)');

  // Rule 3: `quantity` must be a whole number (rejects decimals like 1.5 or strings like "2")
  // and must be between 1 and 20 inclusive.
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20)
    throw new ValidationError('Quantity must be a whole number from 1 to 20');

  // Rule 4: `status` must be one of the allowed workflow states
  if (!STATUSES.includes(status))
    throw new ValidationError(`Status must be one of: ${STATUSES.join(', ')}`);

  // Return a sanitized, normalized order object with leading/trailing spaces removed
  return { student: student.trim(), item: item.trim(), quantity, status };
}