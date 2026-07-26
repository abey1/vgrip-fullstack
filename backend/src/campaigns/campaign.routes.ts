import type { FastifyInstance } from "fastify";
import type { CreateCampaignDto } from "../dto/campaign/create-campaign.dto.js";
import * as campaignController from "./campaign.controller.js";
import { authenticate } from "../auth/auth.middleware.js";
import type { UpdateCampaignDto } from "../dto/campaign/update-campaign.dto.js";

export default async function campaignRoutes(app: FastifyInstance) {
  app.post<{ Body: CreateCampaignDto }>(
    "/create-campaign",
    { preHandler: [authenticate] },
    campaignController.createCampaign,
  );
  app.put<{ Body: UpdateCampaignDto }>(
    "/update-campaign",
    { preHandler: [authenticate] },
    campaignController.updateCampaign,
  );
  app.delete<{ Params: { id: string } }>(
    "/delete-campaign/:id",
    { preHandler: [authenticate] },
    campaignController.deleteCampaign,
  );
  app.get(
    "/campaigns",
    { preHandler: [authenticate] },
    campaignController.findAllCampaigns,
  );
  // More specific than /campaigns/:id — register first
  app.get<{ Params: { id: string } }>(
    "/campaigns/:id/keywords",
    { preHandler: [authenticate] },
    campaignController.findCampaignKeywords,
  );
  app.get<{ Params: { id: string } }>(
    "/campaigns/:id",
    { preHandler: [authenticate] },
    campaignController.findCampaignById,
  );
  app.get(
    "/active-campaigns",
    { preHandler: [authenticate] },
    campaignController.findActiveCampaignsByFrequency,
  );
}
