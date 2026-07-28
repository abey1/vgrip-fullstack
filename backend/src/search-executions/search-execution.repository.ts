import { prisma } from '../db/index.js';

export async function getSearchExecutionLogs(campaignId: string) {
    return prisma.searchExecution.findMany({
        where: {
            campaignId: campaignId,
        },
        select: {
            id: true,
            campaignId: true,
            startedAt: true,
            finishedAt: true,
            keyword: true,
            urlsReturned: true,
            status: true,
        },
    });
}