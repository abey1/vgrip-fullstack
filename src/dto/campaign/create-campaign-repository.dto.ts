import type { CreateCampaignDto } from "./create-campaign.dto.js";

export interface CreateCampaignRepositoryDto extends CreateCampaignDto{
    createdById: string;
}