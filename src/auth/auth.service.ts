import * as authRepository from "./auth.repository.js";
import type { LoginResponseDto } from "../dto/auth/login-response.dto.js";

export async function login(username: string, password: string): Promise<LoginResponseDto> {
    const user = await authRepository.findByUsername(username);

    if(!user){
        throw new Error("User not found");
    }

    if(user.password !== password){
        throw new Error("Invalid password");
    }

    return {
        id: user.id,
        username: user.username,
    }
}