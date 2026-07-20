import { SearchStatus } from "../../generated/prisma/enums.js";

export interface UpdateSearchExecutionDto {
  finishedAt?: Date;

  urlsReturned?: number;

  status?: SearchStatus;
}