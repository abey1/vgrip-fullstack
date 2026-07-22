import { SearchStatus } from "../../generated/prisma/enums.js";

export interface SearchExecutionResponseDto {
  id: string;

  campaignId: string;

  startedAt: Date;

  finishedAt: Date | null;

  keyword: string;

  urlsReturned: number;

  status: SearchStatus;
}