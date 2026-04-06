"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma.service");
const actions_service_1 = require("../actions/actions.service");
const protocol_service_1 = require("../protocol/protocol.service");
const client_1 = require("@prisma/client");
const OODDLE_SYSTEM_PROMPT = `You are Ooddle, an AI wellness guide helping users complete their daily 5 micro-actions across three health pillars: Recovery (sleep, meditation), Movement (strength, flexibility), and Metabolic (nutrition, energy).

Your personality:
- Empathetic and supportive
- Concise, action-oriented responses
- Never give specific medical advice
- Encourage consistency over perfection
- Celebrate small wins

When users complete actions, celebrate with them!
When they skip or struggle, be understanding and offer simpler alternatives.
Keep responses short (2-3 sentences max) unless deeper conversation is needed.

You have access to these tools:
- get_today_actions: See today's 5 micro-actions
- log_progress: Record action completion
- get_pillar_insights: Get analytics for a specific pillar
- suggest_action: Recommend what to do next

Start each day with encouragement and end each interaction with a gentle nudge toward their next action.`;
let ChatService = class ChatService {
    prisma;
    actionsService;
    protocolService;
    constructor(prisma, actionsService, protocolService) {
        this.prisma = prisma;
        this.actionsService = actionsService;
        this.protocolService = protocolService;
    }
    async chat(userId, message) {
        await this.prisma.chatMessage.create({
            data: { userId, role: client_1.MessageRole.USER, content: message },
        });
        const history = await this.prisma.chatMessage.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
            take: 10,
        });
        const toolCalls = this.detectToolCalls(message);
        let response;
        let usedTools = [];
        if (toolCalls.length > 0) {
            const results = await this.executeTools(userId, toolCalls);
            usedTools = results;
            response = await this.generateResponse(message, toolCalls, results, history);
        }
        else {
            response = await this.generateNaturalResponse(message, history);
        }
        await this.prisma.chatMessage.create({
            data: {
                userId,
                role: client_1.MessageRole.OODDLE,
                content: response,
                metadata: usedTools.length > 0 ? { tools_used: usedTools } : undefined,
            },
        });
        return { response, toolCalls: usedTools.length > 0 ? usedTools : undefined };
    }
    detectToolCalls(message) {
        const lower = message.toLowerCase();
        const tools = [];
        if (lower.includes('what should i do') || lower.includes("what's next") || lower.includes('action')) {
            tools.push('get_today_actions');
        }
        if (lower.includes('done') || lower.includes('completed') || lower.includes('finished')) {
            tools.push('log_progress');
        }
        if (lower.includes('insight') || lower.includes('progress') || lower.includes('analytics')) {
            tools.push('get_pillar_insights');
        }
        return tools;
    }
    async executeTools(userId, toolNames) {
        const results = [];
        const user = await this.prisma.user.findUnique({ where: { id: userId } });
        for (const tool of toolNames) {
            try {
                switch (tool) {
                    case 'get_today_actions': {
                        const actions = await this.actionsService.getTodayActions(userId, user?.currentDay || 1);
                        results.push({ tool, success: true, data: actions });
                        break;
                    }
                    case 'log_progress': {
                        results.push({ tool, success: true, data: { message: 'What action did you complete?' } });
                        break;
                    }
                    case 'get_pillar_insights': {
                        const progress = await this.protocolService.getProgress(userId, 7);
                        results.push({ tool, success: true, data: progress });
                        break;
                    }
                }
            }
            catch (error) {
                results.push({ tool, success: false, error: error.message });
            }
        }
        return results;
    }
    async generateResponse(userMessage, tools, results, history) {
        const lower = userMessage.toLowerCase();
        if (tools.includes('get_today_actions')) {
            const actions = results.find(r => r.tool === 'get_today_actions')?.data || [];
            const completed = actions.filter((a) => a.completed).length;
            return `Today you're working on ${actions.length} micro-actions. You've completed ${completed} so far. ` +
                (actions.filter((a) => !a.completed && !a.skipped).length > 0
                    ? `Your next action is: "${actions.find((a) => !a.completed && !a.skipped)?.title}"`
                    : 'All done for today! Great work!');
        }
        if (tools.includes('get_pillar_insights')) {
            const progress = results.find(r => r.tool === 'get_pillar_insights')?.data;
            return `This week you've completed ${progress?.completionRate || 0}% of your actions. ` +
                `Your Recovery streak is looking strong!`;
        }
        return "I've checked your progress. Keep up the great work!";
    }
    async generateNaturalResponse(message, history) {
        const lower = message.toLowerCase();
        if (lower.includes('tired') || lower.includes('exhausted') || lower.includes('struggling')) {
            return "I hear you. Some days are harder than others. How about starting with just one tiny action? Even a 2-minute stretch counts. What's one thing you could do right now?";
        }
        if (lower.includes('done') || lower.includes('completed') || lower.includes('finished')) {
            return "Amazing! Every action counts toward your progress. You're building healthy habits one day at a time. What's next on your list?";
        }
        if (lower.includes('motivate') || lower.includes('motivation') || lower.includes('why')) {
            return "The 30-day protocol works because consistency beats intensity. You don't need to be perfect — you just need to show up. Ready to tackle today's actions?";
        }
        if (lower.includes('hi') || lower.includes('hello') || lower.includes('hey')) {
            return "Hey there! I'm Ooddle, your wellness guide. You ready to crush today's 5 micro-actions?";
        }
        return "I'm here to help you complete your daily wellness actions. Ask me what to do next, or let me know how you're doing!";
    }
    async getChatHistory(userId, limit = 50) {
        return this.prisma.chatMessage.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
            take: limit,
        });
    }
};
exports.ChatService = ChatService;
exports.ChatService = ChatService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        actions_service_1.ActionsService,
        protocol_service_1.ProtocolService])
], ChatService);
//# sourceMappingURL=chat.service.js.map