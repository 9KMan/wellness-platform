import { Controller, Get, Post, Body, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { ChatService } from './chat.service';
import { ChatMessageDto } from './chat.dto';

@ApiTags('Chat')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('chat')
export class ChatController {
  constructor(private chatService: ChatService) {}

  @Post()
  @ApiOperation({ summary: 'Send message to Ooddle AI agent' })
  async chat(
    user: any, 
    @Body() dto: ChatMessageDto
  ) {
    return this.chatService.chat(user.id, dto.message);
  }

  @Get('history')
  @ApiOperation({ summary: 'Get chat history' })
  async getHistory(
    user: any,
    @Query('limit') limit?: number
  ) {
    const messages = await this.chatService.getChatHistory(user.id, limit || 50);
    return { messages: messages.reverse() };
  }
}
