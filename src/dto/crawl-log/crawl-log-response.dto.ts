import { CrawlStatus } from "../../generated/prisma/enums.js";

export interface CrawlLogResponseDto {
  id: string;

  searchExecutionId: string;

  url: string;

  status: CrawlStatus;

  durationMs: number | null;

  error: string | null;

  createdAt: Date;
}