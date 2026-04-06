import { PrismaService } from '../../prisma.service';
import { ActionsService } from '../actions/actions.service';
import { Pillar, DailyAction } from '@prisma/client';
export interface PillarState {
    level: number;
    streak: number;
    totalCompleted: number;
}
export interface ProtocolStateData {
    currentDay: number;
    pillarStates: Record<string, PillarState>;
    completedActions: string[];
    skippedActions: Record<string, string>;
    adaptationLog: Adaptation[];
}
export interface Adaptation {
    day: number;
    pillar: Pillar;
    type: 'increase' | 'decrease' | 'maintain';
    reason: string;
    previousLevel: number;
    newLevel: number;
}
export declare class ProtocolService {
    private prisma;
    private actionsService;
    constructor(prisma: PrismaService, actionsService: ActionsService);
    getCurrentState(userId: string): Promise<ProtocolStateData>;
    completeAction(userId: string, actionId: string, pillar: Pillar): Promise<{
        completed: boolean;
        newState: ProtocolStateData;
        actionCompleted: DailyAction;
    }>;
    skipAction(userId: string, actionId: string, pillar: Pillar, reason: string): Promise<{
        newState: ProtocolStateData;
        action: DailyAction;
    }>;
    advanceDay(userId: string): Promise<ProtocolStateData>;
    getProgress(userId: string, days?: number): Promise<{
        currentDay: number;
        pillarStates: Record<string, PillarState>;
        actions: {
            id: string;
            createdAt: Date;
            day: number;
            pillar: import("@prisma/client").$Enums.Pillar;
            actionType: string;
            title: string;
            description: string | null;
            duration: number | null;
            completed: boolean;
            completedAt: Date | null;
            skipped: boolean;
            skipReason: string | null;
            userId: string;
        }[];
        progress: {
            id: string;
            createdAt: Date;
            day: number;
            pillar: import("@prisma/client").$Enums.Pillar;
            userId: string;
            metrics: import("@prisma/client/runtime/client").JsonValue;
            notes: string | null;
        }[];
        completionRate: number;
    }>;
    private calculateCompletionRate;
}
