export interface CreateRefreshTokenDto {
    token: string;
    expiresAt: Date;
    userId: string;
}