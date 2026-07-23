export interface LoginDto {
    email: string;
    password: string;
}

export interface RegisterDto {
    email: string;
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