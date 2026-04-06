import { Pillar } from '@prisma/client';
export declare class CompleteActionDto {
    actionId: string;
    pillar: Pillar;
}
export declare class SkipActionDto {
    actionId: string;
    pillar: Pillar;
    reason: string;
}
export declare class GetProgressDto {
    days?: number;
}
