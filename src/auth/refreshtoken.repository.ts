import { prisma} from "../db/index.js";

import type { CreateRefreshTokenDto } from "../dto/refreshtoken/create-refreshtoken.dto.js";

export async function createRefreshToken(refreshToken: CreateRefreshTokenDto){
    return prisma.refreshToken.create({
        data:refreshToken,
    })
}

export async function findRefreshTokenByToken(token: string){
    return prisma.refreshToken.findUnique({
        where: {
            token,
        },
    })
}

export async function deleteRefreshToken(token: string){
    return prisma.refreshToken.delete({
        where: {
            token,
        },
    })
}

export async function deleteRefreshTokenByUserId(userId: string){
    return prisma.refreshToken.deleteMany({
        where: {
            userId,
        },
    })
}

export async function findRefreshTokenByUserId(userId: string){
    return prisma.refreshToken.findMany({
        where: {
            userId,
        },
    })
}

export async function revokeRefreshToken(token: string){
    return prisma.refreshToken.update({
        where: {
            token,
        },
        data: {
            revokedAt: new Date(),
        },
    })
}

