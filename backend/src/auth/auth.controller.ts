import type { FastifyReply, FastifyRequest } from "fastify";

import * as authService from "./auth.service.js";

import type { LoginDto } from "../dto/auth/login.dto.js";

import type {CreateUserDto} from "../dto/user/create-user.dto.js";

import type { RefreshTokenDto } from "../dto/refreshtoken/refresh-refreshtoken.dto.js";

import type { LogoutTokenDto } from "../dto/token/logout-token.dto.js";

import type { RefreshCookieDto } from "../dto/auth/refresh-cookie.dto.js";

const refreshCookieOptions : RefreshCookieDto = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production" ? true : false,
    maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    path: "/auth",
}

function setRefreshCookie(reply: FastifyReply, refreshToken: string){
    reply.setCookie("refreshToken", refreshToken, refreshCookieOptions);
}

function clearRefreshCookie(reply: FastifyReply){
    reply.clearCookie("refreshToken", {
        path: refreshCookieOptions.path,
        httpOnly: refreshCookieOptions.httpOnly,
        secure: refreshCookieOptions.secure,
        sameSite: refreshCookieOptions.sameSite,
    });
}

function getRefreshToken(request: FastifyRequest){
    const token = request.cookies.refreshToken;
    if (!token) {
        throw new Error("Unauthorized - Refresh token not found");
    }
    return token;
}

function getToken(request: FastifyRequest){
    const token = request.headers?.["authorization"]?.split(" ")[1];
    if (!token) {
        throw new Error("Unauthorized - Token not found");
    }
    return token;
}

export async function login(request: FastifyRequest<{Body: LoginDto}>, reply: FastifyReply){
    const {username, password} = request.body;
    try{
        const user = await authService.login(username, password);
        setRefreshCookie(reply, user.refreshToken);
        return reply.status(200).send({
            accessToken: user.accessToken,
            user: user.user,
        });
    } catch (error) {
        return reply.status(401).send({
            message: error instanceof Error ? error.message : "Login failed",
        })
    }
}

export async function register(request: FastifyRequest<{Body: CreateUserDto}>, reply: FastifyReply){
    try{
        const user = await authService.register(request.body)
        return reply.status(201).send(user);
    }catch (error){
        return reply.status(400).send({
            message: error instanceof Error ? error.message : "Registration failed"
        })
    }
}

export async function refresh(request: FastifyRequest, reply: FastifyReply){
    try{
        const token = request.cookies.refreshToken;
        if (!token) {
            return reply.status(401).send({
                message: "Unauthorized - Refresh token not found"
            })
        }
        const newToken = await authService.refresh(token);
        return reply.status(200).send(newToken);
    }catch (error){
        return reply.status(401).send({
            message: error instanceof Error ? error.message : "Refresh token failed"
        })
    }
}

export async function logout(request: FastifyRequest, reply: FastifyReply){
    try{
        const token = getRefreshToken(request);
        await authService.logout(token);
        clearRefreshCookie(reply);
        return reply.status(200).send({message: "Logged out successfully"});
    }catch (error){
        // Clear cookie even if revoke fails so the browser session cannot refresh again.
        clearRefreshCookie(reply);
        return reply.status(401).send({
            message: error instanceof Error ? error.message : "Logout failed"
        })
    }
}

export async function me(request: FastifyRequest, reply: FastifyReply){
    return reply.status(200).send({user: request.user});
}