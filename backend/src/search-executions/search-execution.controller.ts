import type { FastifyReply, FastifyRequest } from 'fastify';
import { getSearchExecutionLogsService } from './search-execution.service.js';

export async function getSearchExecutionLogs(request: FastifyRequest, reply: FastifyReply) {
    const campaignId = (request.params as { id: string }).id;
    const searchExecutions = await getSearchExecutionLogsService(campaignId);
    return reply.status(200).send(searchExecutions);
}