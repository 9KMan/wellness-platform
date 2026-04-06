import { PrismaService } from '../../prisma.service';
import { Prisma, User, ActivityLevel } from '@prisma/client';
export declare class UsersService {
    private prisma;
    constructor(prisma: PrismaService);
    findByEmail(email: string): Promise<User | null>;
    findById(id: string): Promise<User | null>;
    create(data: Prisma.UserCreateInput): Promise<User>;
    update(id: string, data: Prisma.UserUpdateInput): Promise<User>;
    updatePreferences(id: string, preferences: {
        goals?: object;
        healthConditions?: object;
        activityLevel?: ActivityLevel;
    }): Promise<User>;
    advanceDay(id: string): Promise<User>;
    delete(id: string): Promise<void>;
}
