import jwt from "jsonwebtoken";

import type { JwtPayload } from "jsonwebtoken";

import { jwtConfig } from "../config/jwt.js";

import type { AccessTokenPayloadDto } from "../dto/user/access-token-payload.dto.js";

export function generateAccessToken(user: AccessTokenPayloadDto): string {
    return jwt.sign(
        {id:user.id, username: user.username},
        jwtConfig.accessTokenSecret,
        {
            expiresIn: jwtConfig.accessTokenExpiresIn,
        }
    );
}

export function generateRefreshToken(user: AccessTokenPayloadDto): string {
    return jwt.sign(
        {id:user.id, username: user.username},
        jwtConfig.refreshTokenSecret,
        {
            expiresIn: jwtConfig.refreshTokenExpiresIn,
        }
    )
}

export function verifyAccessToken(token: string): string |JwtPayload {
    return jwt.verify(token, jwtConfig.accessTokenSecret)
}

export function verifyRefreshToken(token: string): string |JwtPayload {
    return jwt.verify(token, jwtConfig.refreshTokenSecret)
}