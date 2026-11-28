import type { InvalidEntry, ServiceRequest, Status } from './types';
import { STATUSES } from './types';



export class ValidationError extends Error {
  constructor(public readonly field: string, message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

// Turn one unknown value from the file into a ServiceRequest, or throw a ValidationError.
// Rules: id is an integer, title has at least 5 characters, category is a non-empty string,
// priority is an integer 1-5, status is one of the Status values, hoursOpen is a number >= 0.
export function toRequest(value: unknown): ServiceRequest {

  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new ValidationError('request', 'Request must be an object');
  }

  const request = value as Record<string, unknown>;

  if (typeof request.id !== 'number' || !Number.isInteger(request.id)) {
    throw new ValidationError('id', 'ID must be an integer');
  }

  if (typeof request.title !== 'string' || request.title.length < 5) {
    throw new ValidationError('title', 'Title must have at least 5 characters');
  } 

  if (typeof request.category !== 'string' || request.category.trim().length === 0) {
    throw new ValidationError('category', 'Category must be a non-empty string');
  }

  if (
    typeof request.priority !== 'number' ||
    !Number.isInteger(request.priority) ||
    request.priority < 1 ||
    request.priority > 5
  ) {
    throw new ValidationError('priority', 'Priority must be an integer from 1 to 5');
  }

  if (!STATUSES.includes(request.status as Status)) {
    throw new ValidationError('status', 'Invalid status');
  }

  if (
    typeof request.hoursOpen !== 'number' ||
    !(request.hoursOpen >= 0)
  ) {
    throw new ValidationError('hoursOpen', 'Hours open must be a non-negative number');
  }



  return {
  id: request.id,
  title: request.title,
  category: request.category,
  priority: request.priority,
  status: request.status as Status,
  hoursOpen: request.hoursOpen
  };
}

// Validate every item. Valid ones go to `valid`, the rest to `invalid` with their index.
// Only catch ValidationError: anything else is a bug and must not be swallowed.
export function validateAll(raw: readonly unknown[]): { valid: ServiceRequest[]; invalid: InvalidEntry[] } {

  const valid: ServiceRequest[] = [];
  const invalid: InvalidEntry[] = [];

  for (let i = 0; i < raw.length; i++) {
    try {
      const request = toRequest(raw[i]);  
      valid.push(request);
  } catch (error) {
      if (error instanceof ValidationError) {
    invalid.push({
      index: i,
      field: error.field,
      message: error.message
    });
  } else {
    throw error;
  }
}
}

  return { valid, invalid };

}


