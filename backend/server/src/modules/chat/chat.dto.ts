import { IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ChatMessageDto {
  @ApiProperty({ example: 'What should I do next?' })
  @IsString()
  @MinLength(1)
  message: string;
}
