import { readRequests, writeSummary } from './io';
import { buildReport, printReport } from './report';
import { validateAll } from './validation';
import { buildCategoryReport, printCategoryReport } from './category-report';
import { readUsers, printUsers } from './users';

// Run with: npx tsx src/main.ts [path] (default: data/requests.json)
const INPUT_PATH = process.argv[2] ?? 'data/requests.json';

function main(): void {
    try {
        const raw = readRequests(INPUT_PATH);

        const { valid, invalid } = validateAll(raw);

        const report = buildReport(valid);

        printReport(report, invalid);

        writeSummary('out/summary.json', report);

        // Category report
        const categoryReport = buildCategoryReport(valid);

        printCategoryReport(categoryReport);

        writeSummary('out/category-summary.json', categoryReport);

        // Users report - Homework 13
        const users = readUsers('data/users.json');

        printUsers(users);

        process.exitCode = invalid.length > 0 ? 1 : 0;

    } catch (error) {
        if (error instanceof Error) {
            console.error(`Error: ${error.message}`);
        } else {
            console.error('An unexpected error occurred.');
        }

        process.exitCode = 1;
    }
}

main();