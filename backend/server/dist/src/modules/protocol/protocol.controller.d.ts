import { ProtocolService } from './protocol.service';
import { CompleteActionDto, SkipActionDto } from './protocol.dto';
export declare class ProtocolController {
    private protocolService;
    constructor(protocolService: ProtocolService);
    getCurrentState(user: any): Promise<import("./protocol.service").ProtocolStateData>;
    completeAction(user: any, dto: CompleteActionDto): Promise<{
        completed: boolean;
        newState: import("./protocol.service").ProtocolStateData;
        actionCompleted: import("@prisma/client").DailyAction;
    }>;
    skipAction(user: any, dto: SkipActionDto): Promise<{
        newState: import("./protocol.service").ProtocolStateData;
        action: import("@prisma/client").DailyAction;
    }>;
    advanceDay(user: any): Promise<import("./protocol.service").ProtocolStateData>;
    getProgress(user: any, days?: number): Promise<{
        currentDay: number;
        pillarStates: Record<string, import("./protocol.service").PillarState>;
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
}
