import type { ServiceRequest, Citizen } from './types';

/*
type ServiceRequest = {
  id: number;
  title: string;
  category: string;
  priority: number;
  status: Status;
  hoursOpen: number;
};
*/

const defaults: Omit<ServiceRequest, 'id'> = {
    title: 'Broken street light',
    category: 'Lighting',
    priority: 3,
    status: 'Submitted',
    hoursOpen: 0
};

let currentId = 1000;

function nextId(): number {
    return ++currentId;
}

export function aRequest(
    overrides: Partial<ServiceRequest> = {}
): ServiceRequest {
    return {
        id: nextId(),
        ...defaults,
        ...overrides
    };
}

const citizenDefaults: Omit<Citizen, 'id'> = {
    name: 'Ivan Ivanov',
    email: 'ivan@example.com',
    role: 'Citizen'
};

const defaultCitizen = aCitizen();

const customCitizen = aCitizen({
    name: 'Maria Petrova',
    email: 'maria@example.com'
});

export function aCitizen(
    overrides: Partial<Citizen> = {}
): Citizen {
    return {
        id: nextId(),
        ...citizenDefaults,
        ...overrides
    };
}


const urgent = aRequest({ priority: 1 });

const resolved = aRequest({
    status: 'Resolved',
    title: 'Fixed lamp'
});

const defaultRequest = aRequest();


function main() {

    console.log(`Urgent requests: ${JSON.stringify(urgent)}`);
    console.log(`Resolved requests: ${JSON.stringify(resolved)}`);
    console.log(`Default requests: ${JSON.stringify(defaultRequest)}`);
    console.log(`Default citizen: ${JSON.stringify(defaultCitizen)}`);
    console.log(`Custom citizen: ${JSON.stringify(customCitizen)}`);
}

    main();