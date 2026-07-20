import { CampaignStatus, ExecutionFrequency } from "../../generated/prisma/enums.js";
import type{ BaseResponseDto } from "../basedto/base-response.dto.js";

export interface CampaignResponseDto extends BaseResponseDto {
   
    name: string;
    description: string;
    status: CampaignStatus;
    executionFrequency: ExecutionFrequency;
    dailyRecordLimit: number;
    createdById: string;
    updatedById: string;
   
}