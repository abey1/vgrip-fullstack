import type { FastifyInstance } from "fastify";
import type { CreateCampaignDto } from "../dto/campaign/create-campaign.dto.js";
import * as campaignController from "./campaign.controller.js";
import { authenticate } from "../auth/auth.middleware.js";

export default async function campaignRoutes(app: FastifyInstance) {
  app.post<{ Body: CreateCampaignDto }>(
    "/create-campaign",
    { preHandler: [authenticate] },
    campaignController.createCampaign,
  );
}
