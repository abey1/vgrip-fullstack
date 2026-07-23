import * as authRepository from "./auth.repository.js";
import type { LoginResponseDto } from "../dto/auth/login-response.dto.js";
import {generateAccessToken, generateRefreshToken} from "../utils/jwt.js";
import type { UserResponseDto } from "../dto/user/user-response.dto.js";
import type { CreateUserDto } from "../dto/user/create-user.dto.js";
import {hashPassword, comparePassword } from "../utils/password.js";
import type { RefreshTokenDto } from "../dto/refreshtoken/refresh-refreshtoken.dto.js";
import * as refreshtokenRepository from "./refreshtoken.repository.js";
import type { RefreshTokenResponseDto } from "../dto/refreshtoken/refreshtoken-response.dto.js";
import * as userRepository from "../users/user.repository.js";

export async function login(username: string, password: string): Promise<LoginResponseDto & { refreshToken: string}>  {
    const user = await authRepository.findByUsername(username);

    if(!user){
        throw new Error("User not found");
    }

    const validPassword = await comparePassword(password, user.password);

    if(!validPassword){
        throw new Error("Invalid password");
    }

    const accessToken = generateAccessToken({id: user.id, username: user.username});
    const refreshToken = generateRefreshToken({id: user.id, username: user.username});
    const userResponse: UserResponseDto = {
        id: user.id,
        username: user.username,
        createdAt: user.createdAt,
    }

    await refreshtokenRepository.createRefreshToken({
        token: refreshToken,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
        userId: user.id,
    })

    return {
        accessToken,
        refreshToken,
        user: userResponse,
    }
}

export async function register(user: CreateUserDto): Promise<UserResponseDto> {
    const existingUser = await authRepository.findByUsername(user.username);
    
    if(existingUser){
        throw new Error("Username already exists");
    }

    const hashedPassword = await hashPassword(user.password);

    const newUser = await authRepository.createUser({
        username: user.username,
        password: hashedPassword,
    })

    return {
        id: newUser.id,
        username: newUser.username,
        createdAt: newUser.createdAt,
    }
}

export async function refresh(refreshToken: string): Promise<RefreshTokenResponseDto> {
    const token = await refreshtokenRepository.findRefreshTokenByToken(refreshToken);
   
    if(!token){
        throw new Error("Invalid refresh token");
    }

    const user = await userRepository.findById(token.userId);

    if(!user){
        throw new Error("User not found");
    }

    if(token.revokedAt){
        throw new Error("Refresh token revoked");
    }

    if(token.expiresAt < new Date()){
        throw new Error("Refresh token expired");
    }

    const accessToken = generateAccessToken({id: user.id, username: user.username});
    return {
        token: accessToken,
        expiresAt: new Date(Date.now() + 15 * 60 * 1000), // 15 minutes
    }
}

export async function logout(token: string): Promise<void> {
    await refreshtokenRepository.revokeRefreshToken(token);
}