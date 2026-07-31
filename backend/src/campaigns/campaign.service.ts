import type { CreateCampaignDto } from "../dto/campaign/create-campaign.dto.js";
import * as campaignRepository from "./campaign.repository.js";
import type { CreateCampaignRepositoryDto } from "../dto/campaign/create-campaign-repository.dto.js";
import type { UpdateCampaignRepositoryDto } from "../dto/campaign/update-campaign-repository.dto.js";
import type { UpdateCampaignDto } from "../dto/campaign/update-campaign.dto.js";
import type { CampaignResponseDto } from "../dto/campaign/campaign-response.dto.js";
import type { KeywordResponseDto } from "../dto/keyword/keyword-response.dto.js";
import { scheduleCampaign, unscheduleCampaign } from "../scheduler/cron.js";
import {runCampaign} from "../scheduler/cron.js";
import { FREQUENCY_CRONS } from "../scheduler/cron.js";


function scheduleCampaignIfActive(status: string, campaignId: string, executionFrequency: string){
    if (status === "ACTIVE") {
        scheduleCampaign({
            id: campaignId,
            executionFrequency: executionFrequency as keyof typeof FREQUENCY_CRONS,
        });
        // Do not await — pipeline is long-running and would block/timeout the HTTP response.
        void runCampaign(campaignId);
        console.log("Scheduling campaign", campaignId);
    } else if (status === "INACTIVE") {
        unscheduleCampaign(campaignId);
        console.log("Unscheduling campaign", campaignId);
    }

}

export async function createCampaign(dto: CreateCampaignDto, createdById: string){
    const repositoryDto: CreateCampaignRepositoryDto = {
        ...dto,
        createdById: createdById,
    }
    const campaign = await campaignRepository.create(repositoryDto);

    scheduleCampaignIfActive(campaign.status, campaign.id, campaign.executionFrequency);
    
    return campaign;
}

export async function updateCampaign(dto: UpdateCampaignDto, updatedById: string){
    const repositoryDto: UpdateCampaignRepositoryDto = {
        ...dto,
        updatedById: updatedById,
    }
    const campaign = await campaignRepository.update(repositoryDto);

    scheduleCampaignIfActive(campaign.status, campaign.id, campaign.executionFrequency);

    // if (repositoryDto.status === "ACTIVE") {
    //     scheduleCampaign({
    //         id: campaign.id,
    //         executionFrequency: campaign.executionFrequency,
    //     });
    //     // Do not await — pipeline is long-running and would block/timeout the HTTP response.
    //     void runCampaign(campaign.id);
    //     console.log("Scheduling campaign", campaign.id);
    // } else if (repositoryDto.status === "INACTIVE") {
    //     unscheduleCampaign(campaign.id);
    //     console.log("Unscheduling campaign", campaign.id);
    // }

    return campaign;
}

export async function deleteCampaign(id: string){
    const campaign = await campaignRepository.deleteCampaign(id);
    return campaign;
}

export async function findAllCampaigns() : Promise<CampaignResponseDto[]> {
    const campaigns = await campaignRepository.findAll();
    return campaigns;
}

export async function findCampaignById(id: string): Promise<CampaignResponseDto | null> {
    const campaign = await campaignRepository.findById(id);
    return campaign;
}

export async function findActiveCampaignsByFrequency(): Promise<CampaignResponseDto[]> {
    const campaigns = await campaignRepository.findActiveCampaignsByFrequency();
    return campaigns;
}

export async function findCampaignKeywords(
  campaignId: string,
): Promise<KeywordResponseDto[] | null> {
  console.log("Finding campaign keywords for campaign", campaignId);
  const campaign = await campaignRepository.findById(campaignId);
  if (!campaign) {
    return null;
  }

  return campaignRepository.findCampaignKeywords(campaignId);
}