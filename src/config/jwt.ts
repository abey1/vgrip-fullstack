export const jwtConfig = {
    accessTokenSecret: process.env.JWT_ACCESS_TOKEN_SECRET!,
    refreshTokenSecret: process.env.JWT_REFRESH_TOKEN_SECRET!,
    accessTokenExpiresIn: 15 * 60,
    refreshTokenExpiresIn: 7 * 24 * 60 * 60,
}