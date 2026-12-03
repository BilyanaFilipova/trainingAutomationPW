
import { describe, test, expect } from 'vitest';

import {
    toRequest,
    validateAll,
    ValidationError
} from '../Homework10/request-report/src/validation';

const validRequest = {
    id: 1042,
    title: 'Broken street light',
    category: 'Lighting',
    priority: 1,
    status: 'Submitted',
    hoursOpen: 5
};

// 1. toRequest
describe('toRequest', () => {

   
    // 1. REQUEST OBJECT VALIDATION
   
    // Invalid request object

    // Arrange
    test.each([
        { value: 42 },
        { value: 'Hello' },
        { value: true },
        { value: undefined },
        { value: null },
        { value: [] },
        { value: [1, 2, 3] }
    ])('throws an error for invalid request $value',
        ({ value }) => {

            // Arrange
            const expectedError = 'Request must be an object';

            // Act - prepare the action
            const action = () => toRequest(value);

            // Assert
            expect(action).toThrow(expectedError);

        });

    // Valid request

    test('returns request for valid object', () => {

        // Arrange
        const request = { ...validRequest };

        // Act
        const result = toRequest(request);

        // Assert
        expect(result).toEqual(validRequest);

    });

    // Empty object

    test('throws an error for an empty object', () => {

        // Arrange
        const request = {};
        const expectedError = 'ID must be an integer';

        // Act
        const action = () => toRequest(request);

        // Assert
        expect(action).toThrow(expectedError);

    });

    // Array containing a valid request

    test('throws an error for an array containing a valid request', () => {

        // Arrange
        const request = [validRequest];
        const expectedError = 'Request must be an object';

        // Act
        const action = () => toRequest(request);

        // Assert
        expect(action).toThrow(expectedError);

    });


    
    // 2.ID VALIDATION
    
    // Invalid ID

    // Arrange
    test.each([
        { id: 1.5 },
        { id: '1042' },
        { id: 'ABC' },
        { id: null },
        { id: undefined },
        { id: true },
        { id: NaN },
        { id: Infinity }
    ])('throws an error for invalid ID $id', ({ id }) => {

        // Arrange
        const request = {
            ...validRequest,
            id: id
        };

        const expectedError = 'ID must be an integer';

        // Act
        const action = () => toRequest(request);

        // Assert
        expect(action).toThrow(expectedError);

    });

    // Valid ID

    // Arrange
    test.each([
        { id: 1042 },
        { id: 0 },
        { id: -1 }
    ])('accepts valid integer ID $id', ({ id }) => {

        // Arrange
        const request = {
            ...validRequest,
            id: id
        };

        // Act
        const result = toRequest(request);

        // Assert
        expect(result).toEqual(request);

    });

    // Missing ID

    test('throws an error when ID is missing', () => {

        // Arrange
        const { id, ...request } = validRequest;
        const expectedError = 'ID must be an integer';

        // Act
        const action = () => toRequest(request);

        // Assert
        expect(action).toThrow(expectedError);

    });


    // 
    // 3.TITLE VALIDATION
    // 

    // Invalid title validation

    // Arrange
    test.each([
        { title: '' },
        { title: 'A' },
        { title: 'ABCD' },
        { title: 12345 },
        { title: 0 },
        { title: true },
        { title: false },
        { title: null },
        { title: undefined },
        { title: [] },
        { title: ['ABCDE'] },
        { title: {} }
    ])('throws an error for invalid title $title', ({ title }) => {

        // Arrange
        const request = {
            ...validRequest,
            title: title
        };

        const expectedError =
            'Title must have at least 5 characters';

        // Act
        const action = () => toRequest(request);

        // Assert
        expect(action).toThrow(expectedError);

    });

    // Valid title validation

    // Arrange
    test.each([
        { title: 'ABCDE' },
        { title: 'ABCDEF' },
        { title: 'Broken street light' },
        { title: '12345' },
        { title: '!@#$%' },
        { title: '     ' },
        { title: '  A  ' },
        { title: 'A'.repeat(100) },
        { title: 'A'.repeat(101) },
        { title: 'A'.repeat(500) }
    ])('accepts valid title "$title"', ({ title }) => {

        // Arrange
        const request = {
            ...validRequest,
            title: title
        };

        // Act
        const result = toRequest(request);

        // Assert
        expect(result).toEqual(request);

    });

    // Missing title

    test('throws an error when title is missing', () => {

        // Arrange
        const { title, ...request } = validRequest;

        const expectedError =
            'Title must have at least 5 characters';

        // Act
        const action = () => toRequest(request);

        // Assert
        expect(action).toThrow(expectedError);

    });


    // 4. CATEGORY VALIDATION
   
    // Invalid category validation

    // Arrange
    test.each([
        { category: '' },
        { category: ' ' },
        { category: '     ' },
        { category: '\t' },
        { category: '\n' },
        { category: 12345 },
        { category: 0 },
        { category: true },
        { category: false },
        { category: null },
        { category: undefined },
        { category: [] },
        { category: ['Lighting'] },
        { category: {} }
    ])('throws an error for invalid category $category',
        ({ category }) => {

            // Arrange
            const request = {
                ...validRequest,
                category: category
            };

            const expectedError =
                'Category must be a non-empty string';

            // Act
            const action = () => toRequest(request);

            // Assert
            expect(action).toThrow(expectedError);

        });

    // Valid category validation

    // Arrange
    test.each([
        { category: 'Lighting' },
        { category: 'Roads' },
        { category: 'Water' },
        { category: 'UnknownCategory' },
        { category: 'A' },
        { category: '12345' },
        { category: '0' },
        { category: '!@#$%' },
        { category: 'lighting' },
        { category: 'LIGHTING' },
        { category: ' Lighting ' },
        { category: 'Street Lighting' },
        { category: 'A'.repeat(100) },
        { category: 'A'.repeat(101) },
        { category: 'A'.repeat(500) }
    ])('accepts valid category "$category"', ({ category }) => {

        // Arrange
        const request = {
            ...validRequest,
            category: category
        };

        // Act
        const result = toRequest(request);

        // Assert
        expect(result).toEqual(request);

    });

    // Missing category

    test('throws an error when category is missing', () => {

        // Arrange
        const { category, ...request } = validRequest;

        const expectedError =
            'Category must be a non-empty string';

        // Act
        const action = () => toRequest(request);

        // Assert
        expect(action).toThrow(expectedError);

    });


    // 5. PRIORITY VALIDATION
   
    // Invalid priority validation

    // Arrange
    test.each([
        { priority: -1 },
        { priority: 0 },
        { priority: 6 },
        { priority: 100 },
        { priority: 0.9 },
        { priority: 1.5 },
        { priority: 4.9 },
        { priority: 5.1 },
        { priority: '1' },
        { priority: '5' },
        { priority: 'ABC' },
        { priority: '' },
        { priority: true },
        { priority: false },
        { priority: null },
        { priority: undefined },
        { priority: NaN },
        { priority: Infinity },
        { priority: -Infinity },
        { priority: [] },
        { priority: [1] },
        { priority: {} }
    ])('throws an error for invalid priority $priority',
        ({ priority }) => {

            // Arrange
            const request = {
                ...validRequest,
                priority: priority
            };

            const expectedError =
                'Priority must be an integer from 1 to 5';

            // Act
            const action = () => toRequest(request);

            // Assert
            expect(action).toThrow(expectedError);

        });

    // Valid priority validation

    // Arrange
    test.each([
        { priority: 1 },
        { priority: 2 },
        { priority: 3 },
        { priority: 4 },
        { priority: 5 }
    ])('accepts valid priority $priority', ({ priority }) => {

        // Arrange
        const request = {
            ...validRequest,
            priority: priority
        };

        // Act
        const result = toRequest(request);

        // Assert
        expect(result).toEqual(request);

    });

    // Missing priority

    test('throws an error when priority is missing', () => {

        // Arrange
        const { priority, ...request } = validRequest;

        const expectedError =
            'Priority must be an integer from 1 to 5';

        // Act
        const action = () => toRequest(request);

        // Assert
        expect(action).toThrow(expectedError);

    });


    // 6.STATUS VALIDATION
   

    // Invalid status validation

    // Arrange
    test.each([
        { status: '' },
        { status: ' ' },
        { status: 'Open' },
        { status: 'Closed' },
        { status: 'Pending' },
        { status: 'submitted' },
        { status: 'SUBMITTED' },
        { status: 'in review' },
        { status: 'resolved' },
        { status: ' Submitted' },
        { status: 'Submitted ' },
        { status: 'InReview' },
        { status: 123 },
        { status: 0 },
        { status: true },
        { status: false },
        { status: null },
        { status: undefined },
        { status: [] },
        { status: ['Submitted'] },
        { status: {} }
    ])('throws an error for invalid status $status', ({ status }) => {

        // Arrange
        const request = {
            ...validRequest,
            status: status
        };

        const expectedError = 'Invalid status';

        // Act
        const action = () => toRequest(request);

        // Assert
        expect(action).toThrow(expectedError);

    });

    // Valid status validation

    // Arrange
    test.each([
        { status: 'Submitted' },
        { status: 'In Review' },
        { status: 'Resolved' }
    ])('accepts valid status "$status"', ({ status }) => {

        // Arrange
        const request = {
            ...validRequest,
            status: status
        };

        // Act
        const result = toRequest(request);

        // Assert
        expect(result).toEqual(request);

    });

    // Missing status

    test('throws an error when status is missing', () => {

        // Arrange
        const { status, ...request } = validRequest;
        const expectedError = 'Invalid status';

        // Act
        const action = () => toRequest(request);

        // Assert
        expect(action).toThrow(expectedError);

    });

    // 7. HOURS OPEN VALIDATION
    
    // Invalid hoursOpen validation

    // Arrange
    test.each([
        { hoursOpen: -1 },
        { hoursOpen: -0.1 },
        { hoursOpen: -100 },
        { hoursOpen: '0' },
        { hoursOpen: '5' },
        { hoursOpen: 'ABC' },
        { hoursOpen: '' },
        { hoursOpen: ' ' },
        { hoursOpen: true },
        { hoursOpen: false },
        { hoursOpen: null },
        { hoursOpen: undefined },
        { hoursOpen: NaN },
        { hoursOpen: -Infinity },
        { hoursOpen: [] },
        { hoursOpen: [5] },
        { hoursOpen: {} }
    ])('throws an error for invalid hoursOpen $hoursOpen',
        ({ hoursOpen }) => {

            // Arrange
            const request = {
                ...validRequest,
                hoursOpen: hoursOpen
            };

            const expectedError =
                'Hours open must be a non-negative number';

            // Act
            const action = () => toRequest(request);

            // Assert
            expect(action).toThrow(expectedError);

        });

    // Valid hoursOpen validation

    // Arrange
    test.each([
        { hoursOpen: 0 },
        { hoursOpen: 0.1 },
        { hoursOpen: 0.5 },
        { hoursOpen: 1 },
        { hoursOpen: 1.5 },
        { hoursOpen: 4 },
        { hoursOpen: 24 },
        { hoursOpen: 72 },
        { hoursOpen: 100 },
        { hoursOpen: 1000000 },
        { hoursOpen: Infinity }
    ])('accepts valid hoursOpen $hoursOpen', ({ hoursOpen }) => {

        // Arrange
        const request = {
            ...validRequest,
            hoursOpen: hoursOpen
        };

        // Act
        const result = toRequest(request);

        // Assert
        expect(result).toEqual(request);

    });

    // Missing hoursOpen

    test('throws an error when hoursOpen is missing', () => {

        // Arrange
        const { hoursOpen, ...request } = validRequest;

        const expectedError =
            'Hours open must be a non-negative number';

        // Act
        const action = () => toRequest(request);

        // Assert
        expect(action).toThrow(expectedError);

    });

    // VALIDATION ERROR DETAILS
    
    // Arrange
    test.each([
        {
            value: null,
            field: 'request',
            message: 'Request must be an object'
        },
        {
            value: { ...validRequest, id: 'ABC' },
            field: 'id',
            message: 'ID must be an integer'
        },
        {
            value: { ...validRequest, title: '' },
            field: 'title',
            message: 'Title must have at least 5 characters'
        },
        {
            value: { ...validRequest, category: '' },
            field: 'category',
            message: 'Category must be a non-empty string'
        },
        {
            value: { ...validRequest, priority: 6 },
            field: 'priority',
            message: 'Priority must be an integer from 1 to 5'
        },
        {
            value: { ...validRequest, status: 'Open' },
            field: 'status',
            message: 'Invalid status'
        },
        {
            value: { ...validRequest, hoursOpen: -1 },
            field: 'hoursOpen',
            message: 'Hours open must be a non-negative number'
        }
    ])('throws ValidationError with correct details for $field',
        ({ value, field, message }) => {

            // Arrange
            const expectedError = {
                name: 'ValidationError',
                field: field,
                message: message
            };

            // Act
            const action = () => toRequest(value);

            // Assert
            expect(action).toThrow(ValidationError);
            expect(action).toThrow(
                expect.objectContaining(expectedError)
            );

        });

});

// VALIDATION ERROR CLASS


describe('ValidationError', () => {

    test('creates an instance of ValidationError', () => {

        // Arrange
        const field = 'id';
        const message = 'ID must be an integer';

        // Act
        const error = new ValidationError(field, message);

        // Assert
        expect(error).toBeInstanceOf(ValidationError);

    });

    test('inherits from the Error class', () => {

        // Arrange
        const field = 'id';
        const message = 'Invalid ID';

        // Act
        const error = new ValidationError(field, message);

        // Assert
        expect(error).toBeInstanceOf(Error);

    });

    test('sets the correct error name', () => {

        // Arrange
        const expectedName = 'ValidationError';

        // Act
        const error = new ValidationError('id', 'Invalid ID');

        // Assert
        expect(error.name).toBe(expectedName);

    });

    test('stores the invalid field name', () => {

        // Arrange
        const expectedField = 'priority';

        // Act
        const error = new ValidationError(
            expectedField,
            'Invalid priority'
        );

        // Assert
        expect(error.field).toBe(expectedField);

    });

    test('stores the correct error message', () => {

        // Arrange
        const expectedMessage = 'Invalid status';

        // Act
        const error = new ValidationError(
            'status',
            expectedMessage
        );

        // Assert
        expect(error.message).toBe(expectedMessage);

    });

});


// VALIDATE ALL

describe('validateAll', () => {

    // Empty input

    test('returns empty arrays for an empty input array', () => {

        // Arrange
        const requests: unknown[] = [];

        // Act
        const result = validateAll(requests);

        // Assert
        expect(result.valid).toEqual([]);
        expect(result.invalid).toEqual([]);

    });

    // One valid request

    test('returns one valid request and no invalid entries', () => {

        // Arrange
        const requests = [{ ...validRequest }];

        // Act
        const result = validateAll(requests);

        // Assert
        expect(result.valid).toEqual(requests);
        expect(result.invalid).toEqual([]);

    });

    // Multiple valid requests

    test('returns all requests when every request is valid', () => {

        // Arrange
        const requests = [
            { ...validRequest, id: 1 },
            { ...validRequest, id: 2 },
            { ...validRequest, id: 3 }
        ];

        // Act
        const result = validateAll(requests);

        // Assert
        expect(result.valid).toEqual(requests);
        expect(result.valid).toHaveLength(3);
        expect(result.invalid).toHaveLength(0);

    });

    // One invalid request

    test('returns an invalid entry for an invalid request', () => {

        // Arrange
        const requests = [
            { ...validRequest, id: 'ABC' }
        ];

        // Act
        const result = validateAll(requests);

        // Assert
        expect(result.valid).toEqual([]);

        expect(result.invalid).toEqual([
            {
                index: 0,
                field: 'id',
                message: 'ID must be an integer'
            }
        ]);

    });

    // Multiple invalid requests

    test('returns all invalid entries when every request is invalid', () => {

        // Arrange
        const requests = [
            { ...validRequest, id: 'ABC' },
            { ...validRequest, title: '' },
            { ...validRequest, priority: 6 }
        ];

        // Act
        const result = validateAll(requests);

        // Assert
        expect(result.valid).toHaveLength(0);
        expect(result.invalid).toHaveLength(3);

        expect(result.invalid).toEqual([
            {
                index: 0,
                field: 'id',
                message: 'ID must be an integer'
            },
            {
                index: 1,
                field: 'title',
                message: 'Title must have at least 5 characters'
            },
            {
                index: 2,
                field: 'priority',
                message: 'Priority must be an integer from 1 to 5'
            }
        ]);

    });

    // Mixed valid and invalid requests

    test('separates valid and invalid requests correctly', () => {

        // Arrange
        const firstRequest = {
            ...validRequest,
            id: 1
        };

        const secondRequest = {
            ...validRequest,
            id: 2,
            title: ''
        };

        const thirdRequest = {
            ...validRequest,
            id: 3
        };

        const requests = [
            firstRequest,
            secondRequest,
            thirdRequest
        ];

        // Act
        const result = validateAll(requests);

        // Assert
        expect(result.valid).toEqual([
            firstRequest,
            thirdRequest
        ]);

        expect(result.invalid).toEqual([
            {
                index: 1,
                field: 'title',
                message: 'Title must have at least 5 characters'
            }
        ]);

    });

    // Invalid request at the beginning

    test('continues validation after an invalid first request', () => {

        // Arrange
        const requests = [
            null,
            { ...validRequest, id: 2 },
            { ...validRequest, id: 3 }
        ];

        // Act
        const result = validateAll(requests);

        // Assert
        expect(result.valid).toHaveLength(2);
        expect(result.invalid).toHaveLength(1);
        expect(result.invalid[0]?.index).toBe(0);

    });

    // Invalid request at the end

    test('reports the correct index for an invalid last request', () => {

        // Arrange
        const requests = [
            { ...validRequest, id: 1 },
            { ...validRequest, id: 2 },
            null
        ];

        // Act
        const result = validateAll(requests);

        // Assert
        expect(result.valid).toHaveLength(2);
        expect(result.invalid).toHaveLength(1);
        expect(result.invalid[0]?.index).toBe(2);

    });

    // Preserve valid request order

    test('preserves the original order of valid requests', () => {

        // Arrange
        const requests = [
            { ...validRequest, id: 30 },
            { ...validRequest, id: 10 },
            { ...validRequest, id: 20 }
        ];

        // Act
        const result = validateAll(requests);

        // Assert
        expect(result.valid).toEqual(requests);

    });

    // Preserve invalid request order

    test('preserves the original order of invalid entries', () => {

        // Arrange
        const requests = [
            null,
            validRequest,
            { ...validRequest, title: '' },
            validRequest,
            { ...validRequest, priority: 6 }
        ];

        // Act
        const result = validateAll(requests);

        // Assert
        expect(result.invalid.map(entry => entry.index))
            .toEqual([0, 2, 4]);

    });

    // Multiple invalid fields

    test('reports the first invalid field of a request', () => {

        // Arrange
        const requests = [
            {
                ...validRequest,
                id: 'ABC',
                title: '',
                priority: 6
            }
        ];

        // Act
        const result = validateAll(requests);

        // Assert
        expect(result.invalid).toEqual([
            {
                index: 0,
                field: 'id',
                message: 'ID must be an integer'
            }
        ]);

    });

    // Input mutation

    test('does not modify the original input array', () => {

        // Arrange
        const requests = [
            { ...validRequest, id: 1 },
            { ...validRequest, id: 2, title: '' }
        ];

        const originalRequests = structuredClone(requests);

        // Act
        validateAll(requests);

        // Assert
        expect(requests).toEqual(originalRequests);

    });

    // Unexpected error

    test('rethrows unexpected errors instead of swallowing them', () => {

        // Arrange
        const unexpectedError = new Error('Unexpected error');

        const brokenRequest = {
            ...validRequest,

            get id(): number {
                throw unexpectedError;
            }
        };

        const requests = [brokenRequest];

        // Act
        const action = () => validateAll(requests);

        // Assert
        expect(action).toThrow(unexpectedError);

    });

});

