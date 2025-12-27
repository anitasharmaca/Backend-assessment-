export interface AuthInput {
    email: string;
    password: string;
}

export interface AuthResponse {
    success: boolean;
    accessToken?: string;
    refreshToken?: string;
    error?: string;
}