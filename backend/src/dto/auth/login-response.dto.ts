import type { UserResponseDto } from "../user/user-response.dto.js";
export interface LoginResponseDto {
   accessToken: string;
   // refreshToken: string;
   user: UserResponseDto;
}

