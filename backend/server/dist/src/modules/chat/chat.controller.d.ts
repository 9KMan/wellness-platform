import { ChatService } from './chat.service';
import { ChatMessageDto } from './chat.dto';
export declare class ChatController {
    private chatService;
    constructor(chatService: ChatService);
    chat(user: any, dto: ChatMessageDto): Promise<{
        response: string;
        toolCalls?: any[];
    }>;
    getHistory(user: any, limit?: number): Promise<{
        messages: {
            id: string;
            role: import("@prisma/client").$Enums.MessageRole;
            createdAt: Date;
            userId: string;
            content: string;
            metadata: import("@prisma/client/runtime/client").JsonValue | null;
            tokens: number | null;
        }[];
    }>;
}
