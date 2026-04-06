import { IsString, IsOptional, IsObject, IsEnum } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { ActivityLevel } from '@prisma/client';

export class UpdateUserDto {
  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  avatarUrl?: string;
}

export class UpdatePreferencesDto {
  @ApiPropertyOptional({ example: { sleep: true, energy: true, weight: false } })
  @IsObject()
  @IsOptional()
  goals?: { weight?: boolean; energy?: boolean; sleep?: boolean; focus?: boolean };

  @ApiPropertyOptional()
  @IsObject()
  @IsOptional()
  healthConditions?: object;

  @ApiPropertyOptional({ enum: ActivityLevel })
  @IsEnum(ActivityLevel)
  @IsOptional()
  activityLevel?: ActivityLevel;
}
