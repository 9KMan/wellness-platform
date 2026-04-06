import { Injectable } from '@nestjs/common';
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

@Injectable()
export class ProtocolService {
  constructor(
    private prisma: PrismaService,
    private actionsService: ActionsService,
  ) {}

  async getCurrentState(userId: string): Promise<ProtocolStateData> {
    let state = await this.prisma.protocolState.findUnique({
      where: { userId },
    });

    if (!state) {
      // Initialize new protocol state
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
      pillarStates: (state.pillarStates as unknown) as Record<string, PillarState>,
      completedActions: (state.completedActions as unknown) as string[],
      skippedActions: (state.skippedActions as unknown) as Record<string, string>,
      adaptationLog: ((state.adaptationLog || []) as unknown) as Adaptation[],
    };
  }

  async completeAction(
    userId: string, 
    actionId: string, 
    pillar: Pillar
  ): Promise<{ completed: boolean; newState: ProtocolStateData; actionCompleted: DailyAction }> {
    // Mark action as completed
    const action = await this.prisma.dailyAction.update({
      where: { id: actionId },
      data: { completed: true, completedAt: new Date() },
    });

    // Get current state
    const state = await this.getCurrentState(userId);
    
    // Update pillar state
    const pillarKey = pillar as string;
    const pillarState = state.pillarStates[pillarKey] || { level: 1, streak: 0, totalCompleted: 0 };
    pillarState.streak += 1;
    pillarState.totalCompleted += 1;
    
    // Adapt difficulty based on streak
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

    // Check if all actions for today are complete
    const todayActions = await this.prisma.dailyAction.findMany({
      where: { userId, day: state.currentDay },
    });

    const allComplete = todayActions.every(a => a.completed || a.skipped);

    // Save updated state
    await this.prisma.protocolState.update({
      where: { userId },
      data: {
        pillarStates: state.pillarStates as any,
        completedActions: [...state.completedActions, actionId],
        adaptationLog: state.adaptationLog as any,
      },
    });

    return {
      completed: allComplete,
      newState: state,
      actionCompleted: action,
    };
  }

  async skipAction(
    userId: string,
    actionId: string,
    pillar: Pillar,
    reason: string
  ): Promise<{ newState: ProtocolStateData; action: DailyAction }> {
    const action = await this.prisma.dailyAction.update({
      where: { id: actionId },
      data: { skipped: true, skipReason: reason },
    });

    const state = await this.getCurrentState(userId);
    const pillarKey = pillar as string;
    
    // Reset streak and potentially decrease difficulty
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
        pillarStates: state.pillarStates as any,
        skippedActions: { ...state.skippedActions, [actionId]: reason },
        adaptationLog: state.adaptationLog as any,
      },
    });

    return { newState: state, action };
  }

  async advanceDay(userId: string): Promise<ProtocolStateData> {
    const state = await this.getCurrentState(userId);
    const newDay = state.currentDay >= 30 ? 1 : state.currentDay + 1;

    // Generate new daily actions for new day
    await this.actionsService.generateDailyActions(
      userId, 
      newDay, 
      state.pillarStates as Record<Pillar, PillarState>
    );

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

  async getProgress(userId: string, days: number = 7) {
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

  private calculateCompletionRate(actions: DailyAction[]): number {
    if (actions.length === 0) return 0;
    const completed = actions.filter(a => a.completed).length;
    return Math.round((completed / actions.length) * 100);
  }
}
