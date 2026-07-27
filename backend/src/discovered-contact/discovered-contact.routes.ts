import type { FastifyInstance } from "fastify";
import { authenticate } from "../auth/auth.middleware.js";
import * as discoveredContactController from "./discovered-contact.controller.js";

export default async function discoveredContactRoutes(app: FastifyInstance) {
  app.get("/discovered-contacts", { preHandler: [authenticate] }, discoveredContactController.getDiscoveredContacts);
}