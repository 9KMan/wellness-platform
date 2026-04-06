import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import { Prisma, User, ActivityLevel } from '@prisma/client';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findByEmail(email: string): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { email } });
  }

  async findById(id: string): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { id } });
  }

  async create(data: Prisma.UserCreateInput): Promise<User> {
    return this.prisma.user.create({ data });
  }

  async update(id: string, data: Prisma.UserUpdateInput): Promise<User> {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return this.prisma.user.update({ where: { id }, data });
  }

  async updatePreferences(
    id: string, 
    preferences: { goals?: object; healthConditions?: object; activityLevel?: ActivityLevel }
  ): Promise<User> {
    return this.prisma.user.update({
      where: { id },
      data: {
        goals: preferences.goals as Prisma.JsonObject,
        healthConditions: preferences.healthConditions as Prisma.JsonObject,
        activityLevel: preferences.activityLevel,
      },
    });
  }

  async advanceDay(id: string): Promise<User> {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    
    // Reset to day 1 if completed 30-day protocol
    const newDay = user.currentDay >= 30 ? 1 : user.currentDay + 1;
    
    return this.prisma.user.update({
      where: { id },
      data: { currentDay: newDay },
    });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.user.delete({ where: { id } });
  }
}
