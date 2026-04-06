import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { ActionsService } from './actions.service';

@ApiTags('Actions')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('actions')
export class ActionsController {
  constructor(private actionsService: ActionsService) {}

  @Get('today')
  @ApiOperation({ summary: 'Get today\'s 5 micro-actions' })
  async getTodayActions(user: any) {
    const actions = await this.actionsService.getTodayActions(user.id, user.currentDay);
    return {
      day: user.currentDay,
      actions,
      completedCount: actions.filter(a => a.completed).length,
      totalCount: actions.length,
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get action by ID' })
  async getAction(@Param('id') id: string) {
    return this.actionsService.getActionById(id);
  }
}
