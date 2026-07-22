import { CampaignStatus, ExecutionFrequency } from "../../generated/prisma/enums.js";
import type { CreateCampaignKeywordRepositoryDto } from "../keyword/create-campaign-keyword-repository.dto.js";

export interface CreateCampaignDto {
    name: string;
    description?: string;
    status: CampaignStatus;
    executionFrequency: ExecutionFrequency;
    dailyRecordLimit: number;
    keywords: CreateCampaignKeywordRepositoryDto[];
}

