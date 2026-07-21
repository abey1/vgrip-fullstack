import type {FastifyInstance} from "fastify";

import * as authController from "./auth.controller.js";

import { authenticate } from "./auth.middleware.js";

export default async function authRoutes(app: FastifyInstance){
    app.post("/auth/login", authController.login);
    app.post("/auth/register", authController.register)
    app.post("/auth/refresh", authController.refresh)
    app.post("/auth/logout", authController.logout)
    app.get("/auth/me", {preHandler: [authenticate]}, authController.me)
}




