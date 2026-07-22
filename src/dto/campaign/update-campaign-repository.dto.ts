import type { UpdateCampaignDto } from "./update-campaign.dto.js";

export interface UpdateCampaignRepositoryDto extends UpdateCampaignDto {
    
    updatedById: string;
}
