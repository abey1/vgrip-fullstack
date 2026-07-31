import type { FastifyInstance } from "fastify";
import { findAllCrawlLogsByExecutionIdController } from "./crawl-log.controller.js";

export async function crawlLogRoutes(fastify: FastifyInstance) {
    fastify.get("/:id/crawl-logs", findAllCrawlLogsByExecutionIdController);
}