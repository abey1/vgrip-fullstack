import { getSearchExecutionLogs } from './search-execution.repository.js';

export async function getSearchExecutionLogsService(campaignId: string) {
    return await getSearchExecutionLogs(campaignId);
}