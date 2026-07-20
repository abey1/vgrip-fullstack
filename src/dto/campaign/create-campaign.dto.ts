import { CampaignStatus, ExecutionFrequency } from "../../generated/prisma/enums.js";

export interface CreateCampaignDto {
    name: string;
    description?: string;
    status: CampaignStatus;
    executionFrequency: ExecutionFrequency;
    dailyRecordLimit: number;
    createdById: string;
}