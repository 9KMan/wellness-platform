import { IsString, IsUUID, IsEnum, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Pillar } from '@prisma/client';

export class CompleteActionDto {
  @ApiProperty()
  @IsUUID()
  actionId: string;

  @ApiProperty({ enum: Pillar })
  @IsEnum(Pillar)
  pillar: Pillar;
}

export class SkipActionDto {
  @ApiProperty()
  @IsUUID()
  actionId: string;

  @ApiProperty({ enum: Pillar })
  @IsEnum(Pillar)
  pillar: Pillar;

  @ApiProperty({ example: 'Too tired today' })
  @IsString()
  reason: string;
}

export class GetProgressDto {
  @ApiPropertyOptional({ default: 7 })
  @IsOptional()
  days?: number;
}
