import type { ServiceRequest } from './types';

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
}

    main();