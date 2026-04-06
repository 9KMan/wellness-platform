import { Controller, Get, Post, Body, Param, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { ProtocolService } from './protocol.service';
import { CompleteActionDto, SkipActionDto, GetProgressDto } from './protocol.dto';

@ApiTags('Protocol')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('protocol')
export class ProtocolController {
  constructor(private protocolService: ProtocolService) {}

  @Get('current')
  @ApiOperation({ summary: 'Get current protocol state' })
  async getCurrentState(user: any) {
    return this.protocolService.getCurrentState(user.id);
  }

  @Post('complete-action')
  @ApiOperation({ summary: 'Mark an action as completed' })
  async completeAction(
    user: any, 
    @Body() dto: CompleteActionDto
  ) {
    return this.protocolService.completeAction(user.id, dto.actionId, dto.pillar);
  }

  @Post('skip-action')
  @ApiOperation({ summary: 'Skip an action with reason' })
  async skipAction(
    user: any,
    @Body() dto: SkipActionDto
  ) {
    return this.protocolService.skipAction(user.id, dto.actionId, dto.pillar, dto.reason);
  }

  @Post('advance-day')
  @ApiOperation({ summary: 'Advance to next day (admin/manual)' })
  async advanceDay(user: any) {
    return this.protocolService.advanceDay(user.id);
  }

  @Get('progress')
  @ApiOperation({ summary: 'Get progress stats' })
  @ApiQuery({ name: 'days', required: false, type: Number })
  async getProgress(
    user: any,
    @Query('days') days?: number
  ) {
    return this.protocolService.getProgress(user.id, days || 7);
  }
}
