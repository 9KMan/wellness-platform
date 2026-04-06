import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import { Pillar, DailyAction } from '@prisma/client';

interface PillarState {
  level: number;
  streak: number;
  totalCompleted: number;
}

// Action templates by pillar and difficulty level
const ACTION_TEMPLATES: Record<Pillar, Record<number, ActionTemplate[]>> = {
  RECOVERY: {
    1: [
      { type: 'meditation', title: 'Morning Meditation', description: '5-minute guided breathing', duration: 5 },
      { type: 'sleep_prep', title: 'Evening Wind-down', description: 'Dim lights, no screens 30 min before bed', duration: 10 },
    ],
    2: [
      { type: 'meditation', title: '10-Minute Meditation', description: 'Body scan and breath awareness', duration: 10 },
      { type: 'sleep_prep', title: 'Sleep Routine', description: 'Consistent bedtime ritual with stretching', duration: 15 },
    ],
    3: [
      { type: 'meditation', title: '15-Minute Deep Meditation', description: 'Visualization and progressive relaxation', duration: 15 },
      { type: 'nap', title: 'Power Nap', description: '20-minute afternoon rest', duration: 20 },
    ],
    4: [
      { type: 'meditation', title: '20-Minute Meditation', description: 'Advanced breathwork and mindfulness', duration: 20 },
      { type: 'sleep_prep', title: 'Sleep Optimization', description: 'Cold room, no blue light, magnesium', duration: 30 },
    ],
    5: [
      { type: 'meditation', title: '30-Minute Deep Practice', description: 'Advanced meditation with journal reflection', duration: 30 },
      { type: 'sleep_tracking', title: 'Sleep Analysis', description: 'Review sleep data and optimize routine', duration: 15 },
    ],
  },
  MOVEMENT: {
    1: [
      { type: 'stretching', title: 'Morning Stretch', description: '5-minute full body stretch', duration: 5 },
      { type: 'walking', title: 'Walk', description: '15-minute brisk walk', duration: 15 },
    ],
    2: [
      { type: 'stretching', title: 'Flexibility Routine', description: '10-minute dynamic stretching', duration: 10 },
      { type: 'strength', title: 'Bodyweight Workout', description: '10 squats, 5 push-ups, 10 lunges', duration: 15 },
    ],
    3: [
      { type: 'strength', title: 'Strength Training', description: 'Full bodyweight routine, 3 sets each', duration: 25 },
      { type: 'balance', title: 'Balance Practice', description: 'Single-leg stands, heel-to-toe walk', duration: 10 },
    ],
    4: [
      { type: 'strength', title: 'Advanced Strength', description: 'Progressive overload workout', duration: 35 },
      { type: 'mobility', title: 'Mobility Work', description: 'Hip and shoulder mobility drills', duration: 15 },
    ],
    5: [
      { type: 'strength', title: 'Peak Performance Workout', description: 'High-intensity strength session', duration: 45 },
      { type: 'active_recovery', title: 'Active Recovery', description: 'Light yoga and foam rolling', duration: 20 },
    ],
  },
  METABOLIC: {
    1: [
      { type: 'hydration', title: 'Morning Water', description: 'Drink 16oz water upon waking', duration: 2 },
      { type: 'meal_prep', title: 'Healthy Breakfast', description: 'Protein + fiber breakfast', duration: 15 },
    ],
    2: [
      { type: 'hydration', title: 'Track Water Intake', description: 'Aim for 8 glasses today', duration: 1 },
      { type: 'meal_prep', title: 'Mindful Lunch', description: 'Eat slowly, no screens', duration: 30 },
    ],
    3: [
      { type: 'nutrition', title: 'Macro-Aware Meal', description: 'Balance protein, carbs, fats', duration: 30 },
      { type: 'snacking', title: 'Healthy Snack', description: 'Nuts, fruit, or vegetables as snack', duration: 5 },
    ],
    4: [
      { type: 'meal_prep', title: 'Prep Tomorrow\'s Meals', description: 'Batch cook for the day', duration: 45 },
      { type: 'intermittent_fasting', title: '16:8 Fast', description: '16-hour fasting window', duration: 1 },
    ],
    5: [
      { type: 'nutrition', title: 'Optimized Nutrition Day', description: 'Track macros, hit protein target', duration: 10 },
      { type: 'supplements', title: 'Supplements Protocol', description: 'Take daily supplements with food', duration: 5 },
    ],
  },
  COGNITION: {
    1: [
      { type: 'focus', title: 'Single-Tasking', description: '30 min focused work, no multitasking', duration: 30 },
    ],
    2: [
      { type: 'learning', title: 'Learn Something New', description: 'Read or watch educational content', duration: 20 },
    ],
    3: [
      { type: 'problem_solving', title: 'Puzzle or Game', description: 'Chess, Sudoku, or brain teaser', duration: 20 },
    ],
    4: [
      { type: 'creative', title: 'Creative Project', description: 'Work on a hobby or creative endeavor', duration: 45 },
    ],
    5: [
      { type: 'deep_work', title: 'Deep Work Session', description: '4 hours focused, no interruptions', duration: 240 },
    ],
  },
  SUPPLEMENTS: {
    1: [
      { type: 'supplement', title: 'Take Daily Vitamin', description: 'Multi-vitamin with breakfast', duration: 2 },
    ],
    2: [
      { type: 'supplement', title: 'Supplement Stack', description: 'Take morning supplements', duration: 5 },
    ],
    3: [
      { type: 'tracking', title: 'Track Supplement Effects', description: 'Note energy and mood changes', duration: 5 },
    ],
    4: [
      { type: 'supplement', title: 'Cycle Supplements', description: 'Follow rotation protocol', duration: 5 },
    ],
    5: [
      { type: 'optimize', title: 'Optimize Protocol', description: 'Review and adjust based on results', duration: 15 },
    ],
  },
};

interface ActionTemplate {
  type: string;
  title: string;
  description: string;
  duration: number;
}

@Injectable()
export class ActionsService {
  constructor(private prisma: PrismaService) {}

  async generateDailyActions(
    userId: string,
    day: number,
    pillarStates: Record<Pillar, PillarState>
  ): Promise<DailyAction[]> {
    // Get 5 actions total: 2 from each top 2 pillars + 1 from third pillar
    const pillars: Pillar[] = ['RECOVERY', 'MOVEMENT', 'METABOLIC'];
    const actions: Partial<DailyAction>[] = [];

    // Prioritize pillars based on goals and streaks
    for (let i = 0; i < 3 && actions.length < 5; i++) {
      const pillar = pillars[i];
      const state = pillarStates[pillar];
      const level = Math.min(state.level, 5);
      const templates = ACTION_TEMPLATES[pillar][level];
      
      // Add 1-2 actions per pillar
      const count = i === 0 ? 2 : 1;
      for (let j = 0; j < count && actions.length < 5; j++) {
        const template = templates[j % templates.length];
        actions.push({
          userId,
          day,
          pillar,
          actionType: template.type,
          title: template.title,
          description: template.description,
          duration: template.duration,
        });
      }
    }

    // Create actions in DB
    const created = await Promise.all(
      actions.map(action => 
        this.prisma.dailyAction.create({ data: action as any })
      )
    );

    return created;
  }

  async getTodayActions(userId: string, day: number): Promise<DailyAction[]> {
    return this.prisma.dailyAction.findMany({
      where: { userId, day },
      orderBy: { pillar: 'asc' },
    });
  }

  async getActionById(actionId: string): Promise<DailyAction | null> {
    return this.prisma.dailyAction.findUnique({
      where: { id: actionId },
    });
  }
}
