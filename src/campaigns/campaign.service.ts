import type { CreateCampaignDto } from "../dto/campaign/create-campaign.dto.js";
import * as campaignRepository from "./campaign.repository.js";
import type { CreateCampaignRepositoryDto } from "../dto/campaign/create-campaign-repository.dto.js";

export async function createCampaign(dto: CreateCampaignDto, createdById: string){
    const repositoryDto: CreateCampaignRepositoryDto = {
        ...dto,
        createdById: createdById,
    }
    const campaign = await campaignRepository.create(repositoryDto);
    
    return campaign;
}