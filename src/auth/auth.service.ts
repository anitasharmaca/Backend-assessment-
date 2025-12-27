import { Injectable } from '@nestjs/common';
import { AuthInput, AuthResponse } from './auth.interface';

export class AuthService {

    validateUser(body: AuthInput) {
        const { email, password } = body;

        // check for empty email or password
        if (!email || !password) {
            return {
                success: false,
                error: "Invalid email or password"
            };  
        }

        // check the validity of email and password
        if(!email.includes('@') || password.length < 8) {
            return {
                success: false,
                error: "Invalid email or password"
            };
        }
        return {
            success: true,
            accessToken: "mockToken123",
            refreshToken: "refresh_token",
        } as AuthResponse;
    }
}
