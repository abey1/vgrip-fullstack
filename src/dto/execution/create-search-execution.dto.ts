import { SearchStatus } from "../../generated/prisma/enums.js";

export interface CreateSearchExecutionDto {
  campaignId: string;

  keyword: string;

  urlsReturned?: number;

  status?: SearchStatus;
}