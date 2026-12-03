import { describe, test, expect } from 'vitest';

import {
  slaHours,
  overdueHours
} from '../Homework10/request-report/src/sla';

import type {
  ServiceRequest
} from '../Homework10/request-report/src/types';

const validRequest: ServiceRequest = {
  id: 1042,
  title: 'Broken street light',
  category: 'Lighting',
  priority: 1,
  status: 'Submitted',
  hoursOpen: 5
};


// ==========================================
// 1. slaHours
// ==========================================

describe('slaHours', () => {

  // Positive tests

  test.each([
    { priority: 1, expected: 4 },
    { priority: 2, expected: 24 },
    { priority: 3, expected: 24 },
    { priority: 4, expected: 72 },
    { priority: 5, expected: 72 }
  ])(
    'returns $expected SLA hours for priority $priority',
    ({ priority, expected }) => {

      // Act
      const result = slaHours(priority);

      // Assert
      expect(result).toBe(expected);
    }
  );


  // Negative tests

  test.each([
    { priority: -1 },
    { priority: 0 },
    { priority: 6 },
    { priority: 100 },
    { priority: 0.9 },
    { priority: 1.5 },
    { priority: 4.9 },
    { priority: 5.1 },
    { priority: NaN },
    { priority: Infinity },
    { priority: -Infinity }
  ])(
    'throws an error for invalid priority $priority',
    ({ priority }) => {

      // Act
      const action = () => slaHours(priority);

      // Assert
      expect(action).toThrow(`Bad priority: ${priority}`);
    }
  );

});


// ==========================================
// 2. overdueHours
// ==========================================

describe('overdueHours', () => {

  // Boundary value tests

  test.each([
    { priority: 1, hoursOpen: 3, expected: 0 },
    { priority: 1, hoursOpen: 4, expected: 0 },
    { priority: 1, hoursOpen: 5, expected: 1 },

    { priority: 2, hoursOpen: 23, expected: 0 },
    { priority: 2, hoursOpen: 24, expected: 0 },
    { priority: 2, hoursOpen: 25, expected: 1 },

    { priority: 3, hoursOpen: 23, expected: 0 },
    { priority: 3, hoursOpen: 24, expected: 0 },
    { priority: 3, hoursOpen: 25, expected: 1 },

    { priority: 4, hoursOpen: 71, expected: 0 },
    { priority: 4, hoursOpen: 72, expected: 0 },
    { priority: 4, hoursOpen: 73, expected: 1 },

    { priority: 5, hoursOpen: 71, expected: 0 },
    { priority: 5, hoursOpen: 72, expected: 0 },
    { priority: 5, hoursOpen: 73, expected: 1 }
  ])(
    'returns $expected overdue hours for priority $priority after $hoursOpen hours',
    ({ priority, hoursOpen, expected }) => {

      // Arrange
      const request: ServiceRequest = {
        ...validRequest,
        priority,
        hoursOpen
      };

      // Act
      const result = overdueHours(request);

      // Assert
      expect(result).toBe(expected);
    }
  );


  // Resolved requests

  test.each([
    { priority: 1, hoursOpen: 100 },
    { priority: 2, hoursOpen: 100 },
    { priority: 3, hoursOpen: 100 },
    { priority: 4, hoursOpen: 100 },
    { priority: 5, hoursOpen: 100 }
  ])(
    'returns zero for resolved requests with priority $priority',
    ({ priority, hoursOpen }) => {

      // Arrange
      const request: ServiceRequest = {
        ...validRequest,
        priority,
        hoursOpen,
        status: 'Resolved'
      };

      // Act
      const result = overdueHours(request);

      // Assert
      expect(result).toBe(0);
    }
  );


  // In Review requests

  test('returns overdue hours for an In Review request', () => {

    // Arrange
    const request: ServiceRequest = {
      ...validRequest,
      priority: 2,
      status: 'In Review',
      hoursOpen: 30
    };

    // Act
    const result = overdueHours(request);

    // Assert
    expect(result).toBe(6);
  });


  // Zero hours

  test('returns zero for a newly submitted request', () => {

    // Arrange
    const request: ServiceRequest = {
      ...validRequest,
      hoursOpen: 0
    };

    // Act
    const result = overdueHours(request);

    // Assert
    expect(result).toBe(0);
  });


  // Fractional hours

  test('returns fractional overdue hours', () => {

    // Arrange
    const request: ServiceRequest = {
      ...validRequest,
      priority: 1,
      hoursOpen: 4.5
    };

    // Act
    const result = overdueHours(request);

    // Assert
    expect(result).toBe(0.5);
  });


  // Invalid priorities

  test.each([
    { priority: 0 },
    { priority: 6 },
    { priority: -1 },
    { priority: 1.5 }
  ])(
    'throws an error for an open request with invalid priority $priority',
    ({ priority }) => {

      // Arrange
      const request: ServiceRequest = {
        ...validRequest,
        priority
      };

      // Act
      const action = () => overdueHours(request);

      // Assert
      expect(action).toThrow(`Bad priority: ${priority}`);
    }
  );

});