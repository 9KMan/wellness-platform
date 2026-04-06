import { ActivityLevel } from '@prisma/client';
export declare class UpdateUserDto {
    name?: string;
    avatarUrl?: string;
}
export declare class UpdatePreferencesDto {
    goals?: {
        weight?: boolean;
        energy?: boolean;
        sleep?: boolean;
        focus?: boolean;
    };
    healthConditions?: object;
    activityLevel?: ActivityLevel;
}
