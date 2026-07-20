import { CrawlStatus } from "../../generated/prisma/enums.js";

export interface CreateCrawlLogDto {
  searchExecutionId: string;

  url: string;

  status?: CrawlStatus;

  durationMs?: number;

  error?: string;
}