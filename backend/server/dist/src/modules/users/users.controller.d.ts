import { UsersService } from './users.service';
import { UpdateUserDto, UpdatePreferencesDto } from './users.dto';
export declare class UsersController {
    private usersService;
    constructor(usersService: UsersService);
    getMe(user: any): Promise<any>;
    updateMe(user: any, dto: UpdateUserDto): Promise<{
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
    updatePreferences(user: any, dto: UpdatePreferencesDto): Promise<{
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
    deleteMe(user: any): Promise<{
        message: string;
    }>;
}
