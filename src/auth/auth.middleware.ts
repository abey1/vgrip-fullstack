import type { FastifyReply, FastifyRequest } from "fastify";

import {verifyAccessToken} from "../utils/jwt.js";

export async function authenticate(request: FastifyRequest, reply: FastifyReply){
    try{
        const authHeader = request.headers.authorization;
        if(!authHeader || !authHeader.startsWith("Bearer ")){
            return reply.status(401).send({
                message: "Missing or invalid authorization header",
            })
        }

        const token = authHeader.replace("Bearer ", "");

        const payload = verifyAccessToken(token);

        request.user = payload;

    }catch (error){
        return reply.status(401).send({
            message: "Invalid token"
        })
    }
}