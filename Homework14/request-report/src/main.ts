import { readRequests, writeSummary } from './io';
import { buildReport, printReport } from './report';
import { validateAll } from './validation';
import { buildCategoryReport, printCategoryReport } from './category-report';

// Run with: npx tsx src/main.ts [path]   (default: data/requests.json)
const INPUT_PATH = process.argv[2] ?? 'data/requests.json';

async function main(): Promise<void> {
  try {
    const raw = await readRequests(INPUT_PATH);

    const { valid, invalid } = validateAll(raw);

    const report = buildReport(valid);

    printReport(report, invalid);

    writeSummary('out/summary.json', report);


    // Category report
    const categoryReport = buildCategoryReport(valid);

    printCategoryReport(categoryReport);

    writeSummary('out/category-summary.json', categoryReport);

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

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});