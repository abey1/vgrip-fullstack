import { api } from "../../api/axios.ts";

import { API } from "../../api/endpoints.ts";

import type { LoginDto, RegisterDto, LoginResponseDto } from "./auth.types.ts";

export async function login(dto: LoginDto): Promise<LoginResponseDto> {
    const response = await api.post<LoginResponseDto>(API.AUTH.LOGIN, dto);
    return response.data;
}

export async function register(dto: RegisterDto): Promise<LoginResponseDto> {
    const response = await api.post<LoginResponseDto>(API.AUTH.REGISTER, dto);
    return response.data;
}

export async function logout(): Promise<void> {
    const response = await api.post<void>(API.AUTH.LOGOUT);
    return response.data;
}