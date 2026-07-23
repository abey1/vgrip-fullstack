import { CampaignStatus, ExecutionFrequency } from "../../generated/prisma/enums.js";
import type{ BaseResponseDto } from "../basedto/base-response.dto.js";
import type { KeywordResponseDto } from "../keyword/keyword-response.dto.js";

export interface CampaignResponseDto extends BaseResponseDto {
   name: string;
   description: string | null;
   status: CampaignStatus;
   executionFrequency: ExecutionFrequency;
   dailyRecordLimit: number;
   campaignKeywords: KeywordResponseDto[];
   createdById: string;
   updatedById: string;
}