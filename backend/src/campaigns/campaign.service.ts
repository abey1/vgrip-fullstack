import type { CreateCampaignDto } from "../dto/campaign/create-campaign.dto.js";
import * as campaignRepository from "./campaign.repository.js";
import type { CreateCampaignRepositoryDto } from "../dto/campaign/create-campaign-repository.dto.js";
import type { UpdateCampaignRepositoryDto } from "../dto/campaign/update-campaign-repository.dto.js";
import type { UpdateCampaignDto } from "../dto/campaign/update-campaign.dto.js";
import type { DeleteCampaignDto } from "../dto/campaign/delete-campaign.dto.js";

export async function createCampaign(dto: CreateCampaignDto, createdById: string){
    const repositoryDto: CreateCampaignRepositoryDto = {
        ...dto,
        createdById: createdById,
    }
    const campaign = await campaignRepository.create(repositoryDto);
    
    return campaign;
}

export async function updateCampaign(dto: UpdateCampaignDto, updatedById: string){
    const repositoryDto: UpdateCampaignRepositoryDto = {
        ...dto,
        updatedById: updatedById,
    }
    const campaign = await campaignRepository.update(repositoryDto);
    return campaign;
}

export async function deleteCampaign(dto: DeleteCampaignDto){
    const campaign = await campaignRepository.deleteCampaign(dto);
    return campaign;
}
