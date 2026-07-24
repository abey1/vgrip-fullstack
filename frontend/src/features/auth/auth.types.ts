export interface LoginDto {
    username: string;
    password: string;
}

export interface RegisterDto {
    username: string;
    password: string;
    name: string;
    surname: string;
}

interface UserResponseDto {
    id: string;
    username: string;
    createdAt: Date;
}

export interface LoginResponseDto {
    accessToken: string;
    refreshToken: string;
    user: UserResponseDto;
}