import { api } from "../../api/axios.ts";

import { API } from "../../api/endpoints.ts";

import type { LoginDto, RegisterDto, LoginResponseDto, RefreshTokenResponseDto } from "./auth.types.ts";
import { setAccessToken } from "../../api/axios.ts";
import { setIsAuthenticated } from "./auth.slice.ts";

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

export async function refreshToken(dispatch: any): Promise<string | null> {
    const response = await api.post<RefreshTokenResponseDto>(API.AUTH.REFRESH);
    if (!response.data?.token) {
        return null;
    }
    // dispatch is used to set isauthenticated to true
    dispatch(setIsAuthenticated(true))
    console.log('response.data.token=====>', response.data.token)
    console.log('response.data=====>', response.data)
    setAccessToken(response.data.token);
    return response.data.token;
}
