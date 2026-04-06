import { PrismaService } from '../../prisma.service';
import { ActionsService } from '../actions/actions.service';
import { ProtocolService } from '../protocol/protocol.service';
export declare class ChatService {
    private prisma;
    private actionsService;
    private protocolService;
    constructor(prisma: PrismaService, actionsService: ActionsService, protocolService: ProtocolService);
    chat(userId: string, message: string): Promise<{
        response: string;
        toolCalls?: any[];
    }>;
    private detectToolCalls;
    private executeTools;
    private generateResponse;
    private generateNaturalResponse;
    getChatHistory(userId: string, limit?: number): Promise<{
        id: string;
        role: import("@prisma/client").$Enums.MessageRole;
        createdAt: Date;
        userId: string;
        content: string;
        metadata: import("@prisma/client/runtime/client").JsonValue | null;
        tokens: number | null;
    }[]>;
}
