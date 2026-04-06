import { PrismaService } from '../../prisma.service';
import { Pillar, DailyAction } from '@prisma/client';
interface PillarState {
    level: number;
    streak: number;
    totalCompleted: number;
}
export declare class ActionsService {
    private prisma;
    constructor(prisma: PrismaService);
    generateDailyActions(userId: string, day: number, pillarStates: Record<Pillar, PillarState>): Promise<DailyAction[]>;
    getTodayActions(userId: string, day: number): Promise<DailyAction[]>;
    getActionById(actionId: string): Promise<DailyAction | null>;
}
export {};
