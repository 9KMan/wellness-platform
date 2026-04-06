import { Module } from '@nestjs/common';
import { ChatController } from './chat.controller';
import { ChatService } from './chat.service';
import { ActionsModule } from '../actions/actions.module';
import { ProtocolModule } from '../protocol/protocol.module';
import { PrismaService } from '../../prisma.service';

@Module({
  imports: [ActionsModule, ProtocolModule],
  controllers: [ChatController],
  providers: [ChatService, PrismaService],
})
export class ChatModule {}
