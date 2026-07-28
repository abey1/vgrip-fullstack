import type { FastifyInstance } from 'fastify';
import { getSearchExecutionLogs } from './search-execution.controller.js';

export default async function searchExecutionRoutes(fastify: FastifyInstance) {
    fastify.get('/:id/search-executions', getSearchExecutionLogs);
}