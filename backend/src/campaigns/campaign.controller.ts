import type{ FastifyRequest, FastifyReply } from "fastify";
import type { CreateCampaignDto } from "../dto/campaign/create-campaign.dto.js";
import * as campaignService from "./campaign.service.js";
import type{ UpdateCampaignDto } from "../dto/campaign/update-campaign.dto.js";


export async function createCampaign(request: FastifyRequest<{Body: CreateCampaignDto}>, reply: FastifyReply){

    const dto = request.body;

    const createdById = request.user.id;

    const campaign = await campaignService.createCampaign(dto, createdById);

    return reply.status(201).send(campaign);
}

export async function updateCampaign(request: FastifyRequest<{Body: UpdateCampaignDto}>, reply: FastifyReply){

    const dto = request.body;

    const updatedById = request.user.id;

    const campaign = await campaignService.updateCampaign(dto, updatedById);

    return reply.status(200).send(campaign);
}

export async function deleteCampaign(request: FastifyRequest<{Params: {id: string}}>, reply: FastifyReply){

    const id = request.params.id;

    const campaign = await campaignService.deleteCampaign(id);

    return reply.status(200).send(campaign);
}

export async function findAllCampaigns(request: FastifyRequest, reply: FastifyReply){
    const campaigns = await campaignService.findAllCampaigns();
    return reply.status(200).send(campaigns);
}

export async function findCampaignById(request: FastifyRequest<{Params: {id: string}}>, reply: FastifyReply){
    const id = request.params.id;
    const campaign = await campaignService.findCampaignById(id);
    return reply.status(200).send(campaign);
}

export async function findActiveCampaignsByFrequency(request: FastifyRequest, reply: FastifyReply){
    // const frequency = request.params.frequency;
    const campaigns = await campaignService.findActiveCampaignsByFrequency();
    return reply.status(200).send(campaigns);
}

export async function findCampaignKeywords(
  request: FastifyRequest<{ Params: { id: string } }>,
  reply: FastifyReply,
) {
  const campaignId = request.params.id;
  const keywords = await campaignService.findCampaignKeywords(campaignId);

  if (keywords === null) {
    return reply.status(404).send({ message: "Campaign not found" });
  }

  return reply.status(200).send(keywords);
}