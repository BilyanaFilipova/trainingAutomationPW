import { describe, test, expect } from 'vitest';

import {
    slaHours,
    formatRequestId,
    isOverdue,
    validateTitle,
    isValidCategory,
    generateSummary
} from '../Homework07/request-utils';

// 1. SLA HOURS

describe('slaHours', () => {

    // Arrange
    test.each([
        { priority: 1, expected: 4 },
        { priority: 2, expected: 8 },
        { priority: 3, expected: 24 },
        { priority: 4, expected: 48 }
    ])('returns $expected hours for priority $priority',
        ({ priority, expected }) => {

        // Act
        const result = slaHours(priority);

        // Assert
        expect(result).toBe(expected);

    });


    // Negative tests
    test.each([
        { priority: 0 },
        { priority: 5 },
        { priority: -1 },
        { priority: 1.5 }
    ])('throws an error for priority $priority',
        ({ priority }) => {

        // Arrange
        const expectedError = 'Invalid priority';

        // Act - prepare the action
        const action = () => slaHours(priority);

        // Assert
        expect(action).toThrow(expectedError);

    });

});


// 2. FORMAT REQUEST ID

describe('formatRequestId', () => {

    // Arrange
    test.each([
        { id: 0, expected: 'REQ-0000' },
        { id: 1, expected: 'REQ-0001' },
        { id: 9, expected: 'REQ-0009' },
        { id: 10, expected: 'REQ-0010' },
        { id: 99, expected: 'REQ-0099' },
        { id: 100, expected: 'REQ-0100' },
        { id: 999, expected: 'REQ-0999' },
        { id: 1000, expected: 'REQ-1000' },
        { id: 9999, expected: 'REQ-9999' },
        { id: 10000, expected: 'REQ-10000' }
    ])('formats ID $id as $expected',
        ({ id, expected }) => {

        // Act
        const result = formatRequestId(id);

        // Assert
        expect(result).toBe(expected);

    });


    // Test different prefixes
    // Arrange
    test.each([
        { id: 42, prefix: 'REQ', expected: 'REQ-0042' },
        { id: 42, prefix: 'BUG', expected: 'BUG-0042' },
        { id: 42, prefix: 'TASK', expected: 'TASK-0042' },
        { id: 42, prefix: '', expected: '-0042' }
    ])('formats ID $id with prefix "$prefix" as $expected',
        ({ id, prefix, expected }) => {

        // Act
        const result = formatRequestId(id, prefix);

        // Assert
        expect(result).toBe(expected);

    });

});


// 3. IS OVERDUE

describe('isOverdue', () => {

    // Arrange
    test.each([
        { createdHour: 10, nowHour: 13, priority: 1, expected: false },
        { createdHour: 10, nowHour: 14, priority: 1, expected: false },
        { createdHour: 10, nowHour: 15, priority: 1, expected: true },
        { createdHour: 10, nowHour: 10, priority: 1, expected: false },
        { createdHour: 10, nowHour: 17, priority: 2, expected: false },
        { createdHour: 10, nowHour: 18, priority: 2, expected: false },
        { createdHour: 10, nowHour: 19, priority: 2, expected: true }
    ])('returns $expected for created $createdHour, now $nowHour and priority $priority',
        ({ createdHour, nowHour, priority, expected }) => {

        // Act
        const result = isOverdue(createdHour, nowHour, priority);

        // Assert
        expect(result).toBe(expected);

    });


    // Negative tests
    // Arrange
    test.each([
        {
            createdHour: 10,
            nowHour: 9,
            priority: 1,
            expectedError: 'createdHour cannot be greater than nowHour'
        },
        {
            createdHour: 20,
            nowHour: 10,
            priority: 2,
            expectedError: 'createdHour cannot be greater than nowHour'
        },
        {
            createdHour: 10,
            nowHour: 15,
            priority: 0,
            expectedError: 'Invalid priority'
        },
        {
            createdHour: 10,
            nowHour: 15,
            priority: 5,
            expectedError: 'Invalid priority'
        }
    ])('throws "$expectedError" for created $createdHour, now $nowHour and priority $priority',
        ({ createdHour, nowHour, priority, expectedError }) => {

        // Act - prepare the action
        const action = () => isOverdue(createdHour, nowHour, priority);

        // Assert
        expect(action).toThrow(expectedError);

    });

});


//4. VALIDATE TITLE

describe('validateTitle', () => {

    // Arrange
    test.each([
        { title: '', expected: false },
        { title: 'a'.repeat(4), expected: false },
        { title: 'a'.repeat(5), expected: true },
        { title: 'a'.repeat(6), expected: true },
        { title: 'a'.repeat(50), expected: true },
        { title: 'a'.repeat(99), expected: true },
        { title: 'a'.repeat(100), expected: true },
        { title: 'a'.repeat(101), expected: false }
    ])('validates title "$title" as $expected',
        ({ title, expected }) => {

        // Act
        const result = validateTitle(title);

        // Assert
        expect(result).toBe(expected);

    });

});

//5. IS VALID CATEGORY
describe('isValidCategory', () => {

    // Arrange
    test.each([
        {
            category: 'Lighting',
            allowedCategories: ['Lighting', 'Roads', 'Water'],
            expected: true
        },
        {
            category: 'Roads',
            allowedCategories: ['Lighting', 'Roads', 'Water'],
            expected: true
        },
        {
            category: 'Water',
            allowedCategories: ['Lighting', 'Roads', 'Water'],
            expected: true
        },
        {
            category: 'Transport',
            allowedCategories: ['Lighting', 'Roads', 'Water'],
            expected: false
        },
        {
            category: 'lighting',
            allowedCategories: ['Lighting', 'Roads', 'Water'],
            expected: false
        },
        {
            category: '',
            allowedCategories: ['Lighting', 'Roads', 'Water'],
            expected: false
        },
        {
            category: 'Lighting',
            allowedCategories: [],
            expected: false
        },
        {
            category: 'Lighting ',
            allowedCategories: ['Lighting', 'Roads', 'Water'],
            expected: false
        }
    ])(
        'validates category "$category" as $expected',
        ({ category, allowedCategories, expected }) => {

            // Act
            const result = isValidCategory(
                category,
                allowedCategories
            );

            // Assert
            expect(result).toBe(expected);
        }
    );

});


//6. GENERATE SUMMARY
describe('generateSummary', () => {

    // Arrange
    test.each([
        {
            request: {
                id: 'REQ-1042',
                title: 'Broken street light',
                priority: 1,
                status: 'Submitted'
            },
            expected: 'Request REQ-1042: "Broken street light" with priority 1 is currently Submitted.'
        },
        {
            request: {
                id: 'REQ-0001',
                title: 'Damaged road',
                priority: 2,
                status: 'In Review'
            },
            expected: 'Request REQ-0001: "Damaged road" with priority 2 is currently In Review.'
        },
        {
            request: {
                id: 'REQ-0099',
                title: 'Water leak',
                priority: 3,
                status: 'Resolved'
            },
            expected: 'Request REQ-0099: "Water leak" with priority 3 is currently Resolved.'
        },
        {
            request: {
                id: 'REQ-9999',
                title: 'Broken traffic light',
                priority: 4,
                status: 'Submitted'
            },
            expected: 'Request REQ-9999: "Broken traffic light" with priority 4 is currently Submitted.'
        },
        {
            request: {
                id: 'REQ-0000',
                title: '',
                priority: 1,
                status: 'Submitted'
            },
            expected: 'Request REQ-0000: "" with priority 1 is currently Submitted.'
        }
    ])(
        'generates a summary for $request.id with status $request.status',
        ({ request, expected }) => {

            // Act
            const result = generateSummary(request);

            // Assert
            expect(result).toBe(expected);
        }
    );

    // Additional title validation scenarios

    // Arrange
    test.each([
        { title: '     ', expected: true },
        { title: '    ', expected: false },
        { title: '12345', expected: true },
        { title: '!@#$%', expected: true },
        { title: '  A  ', expected: true }
    ])('returns $expected for title "$title"',
        ({ title, expected }) => {

            // Act
            const result = validateTitle(title);

            // Assert
            expect(result).toBe(expected);

        });

});