import { CampaignStatus, ExecutionFrequency } from "../../generated/prisma/enums.js";

export interface UpdateCampaignDto {
    name?: string;
    description?: string;
    status?: CampaignStatus;
    executionFrequency?: ExecutionFrequency;
    dailyRecordLimit?: number;
    updatedById: string;
}