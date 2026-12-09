import { readRequests } from './io.js';
import type { User } from './types.js';

export function readUsers(path: string): User[] {

    const raw = readRequests(path);

    return raw.map(toUser);
}

function toUser(value: unknown): User {

    if (
        typeof value !== 'object' ||
        value === null ||
        Array.isArray(value)
    ) {
        throw new Error('User must be an object');
    }

    const user = value as Record<string, unknown>;

    if (
        typeof user.id !== 'number' ||
        !Number.isInteger(user.id)
    ) {
        throw new Error('Invalid user ID');
    }

    if (
        typeof user.email !== 'string' ||
        user.email.trim() === ''
    ) {
        throw new Error('Invalid user email');
    }

    if (
        user.role !== 'Citizen' &&
        user.role !== 'Clerk' &&
        user.role !== 'Supervisor'
    ) {
        throw new Error('Invalid user role');
    }

    return {
        id: user.id,
        email: user.email,
        role: user.role
    };
}

export function printUsers(users: readonly User[]): void {

    console.log('\n=== USERS ===');

    const lines = users.map(user =>
        `${user.email} | Role: ${user.role}`
    );

    console.log(lines.join('\n'));
}