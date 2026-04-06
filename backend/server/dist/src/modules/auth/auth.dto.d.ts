export declare class RegisterDto {
    email: string;
    password: string;
    name?: string;
    goals?: {
        weight?: boolean;
        energy?: boolean;
        sleep?: boolean;
        focus?: boolean;
    };
}
export declare class LoginDto {
    email: string;
    password: string;
}
export declare class RefreshTokenDto {
    refreshToken: string;
}
export declare class AuthResponseDto {
    user: {
        id: string;
        email: string;
        name?: string;
        currentDay: number;
    };
    accessToken: string;
    refreshToken: string;
}
