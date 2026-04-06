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
exports.ProtocolService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma.service");
const actions_service_1 = require("../actions/actions.service");
let ProtocolService = class ProtocolService {
    prisma;
    actionsService;
    constructor(prisma, actionsService) {
        this.prisma = prisma;
        this.actionsService = actionsService;
    }
    async getCurrentState(userId) {
        let state = await this.prisma.protocolState.findUnique({
            where: { userId },
        });
        if (!state) {
            state = await this.prisma.protocolState.create({
                data: {
                    userId,
                    currentDay: 1,
                    pillarStates: {
                        RECOVERY: { level: 1, streak: 0, totalCompleted: 0 },
                        MOVEMENT: { level: 1, streak: 0, totalCompleted: 0 },
                        METABOLIC: { level: 1, streak: 0, totalCompleted: 0 },
                        COGNITION: { level: 1, streak: 0, totalCompleted: 0 },
                        SUPPLEMENTS: { level: 1, streak: 0, totalCompleted: 0 },
                    },
                    completedActions: [],
                    skippedActions: {},
                    adaptationLog: [],
                },
            });
        }
        return {
            currentDay: state.currentDay,
            pillarStates: state.pillarStates,
            completedActions: state.completedActions,
            skippedActions: state.skippedActions,
            adaptationLog: (state.adaptationLog || []),
        };
    }
    async completeAction(userId, actionId, pillar) {
        const action = await this.prisma.dailyAction.update({
            where: { id: actionId },
            data: { completed: true, completedAt: new Date() },
        });
        const state = await this.getCurrentState(userId);
        const pillarKey = pillar;
        const pillarState = state.pillarStates[pillarKey] || { level: 1, streak: 0, totalCompleted: 0 };
        pillarState.streak += 1;
        pillarState.totalCompleted += 1;
        if (pillarState.streak >= 5 && pillarState.level < 5) {
            pillarState.level += 1;
            state.adaptationLog.push({
                day: state.currentDay,
                pillar,
                type: 'increase',
                reason: '5-day streak achieved',
                previousLevel: pillarState.level - 1,
                newLevel: pillarState.level,
            });
        }
        state.pillarStates[pillarKey] = pillarState;
        const todayActions = await this.prisma.dailyAction.findMany({
            where: { userId, day: state.currentDay },
        });
        const allComplete = todayActions.every(a => a.completed || a.skipped);
        await this.prisma.protocolState.update({
            where: { userId },
            data: {
                pillarStates: state.pillarStates,
                completedActions: [...state.completedActions, actionId],
                adaptationLog: state.adaptationLog,
            },
        });
        return {
            completed: allComplete,
            newState: state,
            actionCompleted: action,
        };
    }
    async skipAction(userId, actionId, pillar, reason) {
        const action = await this.prisma.dailyAction.update({
            where: { id: actionId },
            data: { skipped: true, skipReason: reason },
        });
        const state = await this.getCurrentState(userId);
        const pillarKey = pillar;
        const pillarState = state.pillarStates[pillarKey] || { level: 1, streak: 0, totalCompleted: 0 };
        pillarState.streak = 0;
        if (pillarState.level > 1) {
            pillarState.level -= 1;
            state.adaptationLog.push({
                day: state.currentDay,
                pillar,
                type: 'decrease',
                reason: `User skipped: ${reason}`,
                previousLevel: pillarState.level + 1,
                newLevel: pillarState.level,
            });
        }
        state.pillarStates[pillarKey] = pillarState;
        await this.prisma.protocolState.update({
            where: { userId },
            data: {
                pillarStates: state.pillarStates,
                skippedActions: { ...state.skippedActions, [actionId]: reason },
                adaptationLog: state.adaptationLog,
            },
        });
        return { newState: state, action };
    }
    async advanceDay(userId) {
        const state = await this.getCurrentState(userId);
        const newDay = state.currentDay >= 30 ? 1 : state.currentDay + 1;
        await this.actionsService.generateDailyActions(userId, newDay, state.pillarStates);
        await this.prisma.protocolState.update({
            where: { userId },
            data: { currentDay: newDay },
        });
        await this.prisma.user.update({
            where: { id: userId },
            data: { currentDay: newDay },
        });
        return this.getCurrentState(userId);
    }
    async getProgress(userId, days = 7) {
        const state = await this.getCurrentState(userId);
        const startDay = Math.max(1, state.currentDay - days);
        const actions = await this.prisma.dailyAction.findMany({
            where: {
                userId,
                day: { gte: startDay, lte: state.currentDay },
            },
            orderBy: { day: 'asc' },
        });
        const progress = await this.prisma.pillarProgress.findMany({
            where: {
                userId,
                day: { gte: startDay, lte: state.currentDay },
            },
            orderBy: { day: 'asc' },
        });
        return {
            currentDay: state.currentDay,
            pillarStates: state.pillarStates,
            actions,
            progress,
            completionRate: this.calculateCompletionRate(actions),
        };
    }
    calculateCompletionRate(actions) {
        if (actions.length === 0)
            return 0;
        const completed = actions.filter(a => a.completed).length;
        return Math.round((completed / actions.length) * 100);
    }
};
exports.ProtocolService = ProtocolService;
exports.ProtocolService = ProtocolService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        actions_service_1.ActionsService])
], ProtocolService);
//# sourceMappingURL=protocol.service.js.map