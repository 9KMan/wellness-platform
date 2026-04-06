import { ConfigService } from '@nestjs/config';
import { UsersService } from '../users/users.service';
export interface JwtPayload {
    sub: string;
    email: string;
}
declare const JwtStrategy_base: new (...args: any) => any;
export declare class JwtStrategy extends JwtStrategy_base {
    private configService;
    private usersService;
    constructor(configService: ConfigService, usersService: UsersService);
    validate(payload: JwtPayload): Promise<{
        name: string | null;
        id: string;
        email: string;
        password: string;
        avatarUrl: string | null;
        role: import("@prisma/client").$Enums.UserRole;
        goals: import("@prisma/client/runtime/client").JsonValue | null;
        healthConditions: import("@prisma/client/runtime/client").JsonValue | null;
        activityLevel: import("@prisma/client").$Enums.ActivityLevel;
        currentDay: number;
        startDate: Date;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
export {};
