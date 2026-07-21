import type{ FastifyRequest, FastifyReply } from "fastify";
import type { CreateCampaignDto } from "../dto/campaign/create-campaign.dto.js";
import * as campaignService from "./campaign.service.js";

export async function createCampaign(request: FastifyRequest<{Body: CreateCampaignDto}>, reply: FastifyReply){

    const dto = request.body;

    const createdById = request.user.id;

    const campaign = await campaignService.createCampaign(dto, createdById);

    return reply.status(201).send(campaign);
}