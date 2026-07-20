import jwt from "jsonwebtoken";

import type { JwtPayload } from "jsonwebtoken";

import { jwtConfig } from "../config/jwt.js";

export function generateAccessToken(userId: string): string {
    return jwt.sign(
        {userId},
        jwtConfig.accessTokenSecret,
        {
            expiresIn: jwtConfig.accessTokenExpiresIn,
        }
    );
}

export function generateRefreshToken(userId: string): string {
    return jwt.sign(
        {userId},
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