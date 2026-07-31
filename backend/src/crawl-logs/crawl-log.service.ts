import { createCrawlLog, findAllCrawlLogsByExecutionId } from "./crawl-log.repository.js";
import { updateCrawlLog } from "./crawl-log.repository.js";
import type { CreateCrawlLogDto } from "../dto/crawl-log/create-crawl-log.dto.ts";
import type { CrawlLogResponseDto } from "../dto/crawl-log/crawl-log-response.dto.ts";
import type { UpdateCrawlLogDto } from "../dto/crawl-log/update-crawl-log.dto.ts";

export async function createCrawlLogService(crawlLog: CreateCrawlLogDto): Promise<CrawlLogResponseDto> {
    return createCrawlLog(crawlLog);
}

export async function updateCrawlLogService(id: string, updateCrawlLogDto: UpdateCrawlLogDto): Promise<CrawlLogResponseDto> {
    return updateCrawlLog(id, updateCrawlLogDto);
}

export async function findAllCrawlLogsByExecutionIdService(executionId: string): Promise<CrawlLogResponseDto[]> {
    return findAllCrawlLogsByExecutionId(executionId);
}