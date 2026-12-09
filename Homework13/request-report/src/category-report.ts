import type { ServiceRequest } from './types';

export type CategorySummary = {
    count: number;
    totalHours: number;
    averageHours: number;
};

export function buildCategoryReport(
    valid: readonly ServiceRequest[]
): Record<string, CategorySummary> {

    const categories = [...new Set(
        valid.map(request => request.category)
    )];

    const groups = categories.map(category => {

        const requests = valid.filter(
            request => request.category === category
        );

        const count = requests.length;

        const totalHours = requests.reduce(
            (sum, request) => sum + request.hoursOpen,
            0
        );

        const averageHours = totalHours / count;

        return [
            category,
            {
                count,
                totalHours,
                averageHours
            }
        ] as const;
    });

    return Object.fromEntries(groups);
}

export function printCategoryReport(
    report: Record<string, CategorySummary>
): void {

    console.log('\n=== CATEGORY REPORT ===');

    for (const [category, group] of Object.entries(report)) {
        console.log(
            `${category} | ` +
            `Requests: ${group.count} | ` +
            `Average hours open: ${group.averageHours.toFixed(2)}h`
        );
    }
}