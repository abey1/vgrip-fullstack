import { prisma } from "../db/index.js";
import type { CreateCrawlLogDto } from "../dto/crawl-log/create-crawl-log.dto.js";
import type { CrawlLogResponseDto } from "../dto/crawl-log/crawl-log-response.dto.js";
import type { UpdateCrawlLogDto } from "../dto/crawl-log/update-crawl-log.dto.ts";
import { CrawlStatus } from "../generated/prisma/enums.js";

export async function createCrawlLog(crawlLog: CreateCrawlLogDto): Promise<CrawlLogResponseDto> {
    return prisma.crawlLog.create({
        data: crawlLog,
        select: {
            id: true,  
            searchExecutionId: true,
            url: true,
            status: true,
            durationMs: true,
            error: true,
            createdAt: true,
        },
    });
}

export async function updateCrawlLog(id: string, updateCrawlLog: UpdateCrawlLogDto): Promise<CrawlLogResponseDto> {
    return prisma.crawlLog.update({
        where: { id },
        data: updateCrawlLog,
        select: {
            id: true,
            searchExecutionId: true,
            url: true,
            status: true,
            durationMs: true,
            error: true,
            createdAt: true,
        },
    });
}

export async function findAllCrawlLogsByExecutionId(executionId: string): Promise<CrawlLogResponseDto[]> {
    return prisma.crawlLog.findMany({
        where: { searchExecutionId: executionId },
        select: {
            id: true,
            searchExecutionId: true,
            url: true,
            status: true,
            durationMs: true,
            error: true,
            createdAt: true,
        },
    });
}