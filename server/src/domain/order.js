// DOMAIN: business rules only. No Express, no SQL.
export const STATUSES = ['pending', 'preparing', 'ready'];

export class ValidationError extends Error {}
export class NotFoundError extends Error {}

export function makeOrder({ student, item, quantity, status = 'pending' } = {}) {
  if (typeof student !== 'string' || !student.trim() || student.trim().length > 50)
    throw new ValidationError('Student name is required (max 50 characters)');
  if (typeof item !== 'string' || !item.trim() || item.trim().length > 50)
    throw new ValidationError('Item is required (max 50 characters)');
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20)
    throw new ValidationError('Quantity must be a whole number from 1 to 20');
  if (!STATUSES.includes(status))
    throw new ValidationError(`Status must be one of: ${STATUSES.join(', ')}`);

  return { student: student.trim(), item: item.trim(), quantity, status };
}
