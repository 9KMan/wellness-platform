import { ActionsService } from './actions.service';
export declare class ActionsController {
    private actionsService;
    constructor(actionsService: ActionsService);
    getTodayActions(user: any): Promise<{
        day: any;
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
        completedCount: number;
        totalCount: number;
    }>;
    getAction(id: string): Promise<{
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
    } | null>;
}
