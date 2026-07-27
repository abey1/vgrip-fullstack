import { CrawlStatus } from "../../generated/prisma/enums.js";

export interface UpdateCrawlLogDto {
  searchExecutionId?: string;

  url?: string;

  status?: CrawlStatus;

  durationMs?: number;

  error?: string;
}