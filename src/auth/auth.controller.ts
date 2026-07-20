import type { FastifyReply, FastifyRequest } from "fastify";

import * as authService from "./auth.service.js";

import type { LoginDto } from "../dto/auth/login.dto.js";

export async function login(request: FastifyRequest<{Body: LoginDto}>, reply: FastifyReply){
    const {username, password} = request.body;
    try{
        const user = await authService.login(username, password);
        return reply.status(200).send(user);
    } catch (error) {
        return reply.status(401).send({
            message: error instanceof Error ? error.message : "Login failed",
        })
    }
}