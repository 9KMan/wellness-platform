import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { ProtocolModule } from './modules/protocol/protocol.module';
import { ActionsModule } from './modules/actions/actions.module';
import { ChatModule } from './modules/chat/chat.module';
import { PrismaService } from './prisma.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    AuthModule,
    UsersModule,
    ProtocolModule,
    ActionsModule,
    ChatModule,
  ],
  providers: [PrismaService],
})
export class AppModule {}
