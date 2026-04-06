import { Module } from '@nestjs/common';
import { ProtocolController } from './protocol.controller';
import { ProtocolService } from './protocol.service';
import { UsersModule } from '../users/users.module';
import { ActionsModule } from '../actions/actions.module';
import { PrismaService } from '../../prisma.service';

@Module({
  imports: [UsersModule, ActionsModule],
  controllers: [ProtocolController],
  providers: [ProtocolService, PrismaService],
  exports: [ProtocolService],
})
export class ProtocolModule {}
