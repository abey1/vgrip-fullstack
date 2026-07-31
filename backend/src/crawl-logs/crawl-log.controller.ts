import type { FastifyReply, FastifyRequest } from "fastify";
import { findAllCrawlLogsByExecutionIdService } from "./crawl-log.service.js";


export async function findAllCrawlLogsByExecutionIdController(request: FastifyRequest, reply: FastifyReply) {
    const { id } = request.params as { id: string };
    const crawlLogs = await findAllCrawlLogsByExecutionIdService(id);
    return reply.status(200).send(crawlLogs);
}
