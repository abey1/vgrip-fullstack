import type {FastifyInstance} from "fastify";

import * as authController from "./auth.controller.js";

export default async function authRoutes(app: FastifyInstance){
    app.post("/auth/login", authController.login);
}



