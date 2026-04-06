"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProtocolController = void 0;
const common_1 = require("@nestjs/common");
const passport_1 = require("@nestjs/passport");
const swagger_1 = require("@nestjs/swagger");
const protocol_service_1 = require("./protocol.service");
const protocol_dto_1 = require("./protocol.dto");
let ProtocolController = class ProtocolController {
    protocolService;
    constructor(protocolService) {
        this.protocolService = protocolService;
    }
    async getCurrentState(user) {
        return this.protocolService.getCurrentState(user.id);
    }
    async completeAction(user, dto) {
        return this.protocolService.completeAction(user.id, dto.actionId, dto.pillar);
    }
    async skipAction(user, dto) {
        return this.protocolService.skipAction(user.id, dto.actionId, dto.pillar, dto.reason);
    }
    async advanceDay(user) {
        return this.protocolService.advanceDay(user.id);
    }
    async getProgress(user, days) {
        return this.protocolService.getProgress(user.id, days || 7);
    }
};
exports.ProtocolController = ProtocolController;
__decorate([
    (0, common_1.Get)('current'),
    (0, swagger_1.ApiOperation)({ summary: 'Get current protocol state' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ProtocolController.prototype, "getCurrentState", null);
__decorate([
    (0, common_1.Post)('complete-action'),
    (0, swagger_1.ApiOperation)({ summary: 'Mark an action as completed' }),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, protocol_dto_1.CompleteActionDto]),
    __metadata("design:returntype", Promise)
], ProtocolController.prototype, "completeAction", null);
__decorate([
    (0, common_1.Post)('skip-action'),
    (0, swagger_1.ApiOperation)({ summary: 'Skip an action with reason' }),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, protocol_dto_1.SkipActionDto]),
    __metadata("design:returntype", Promise)
], ProtocolController.prototype, "skipAction", null);
__decorate([
    (0, common_1.Post)('advance-day'),
    (0, swagger_1.ApiOperation)({ summary: 'Advance to next day (admin/manual)' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ProtocolController.prototype, "advanceDay", null);
__decorate([
    (0, common_1.Get)('progress'),
    (0, swagger_1.ApiOperation)({ summary: 'Get progress stats' }),
    (0, swagger_1.ApiQuery)({ name: 'days', required: false, type: Number }),
    __param(1, (0, common_1.Query)('days')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number]),
    __metadata("design:returntype", Promise)
], ProtocolController.prototype, "getProgress", null);
exports.ProtocolController = ProtocolController = __decorate([
    (0, swagger_1.ApiTags)('Protocol'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Controller)('protocol'),
    __metadata("design:paramtypes", [protocol_service_1.ProtocolService])
], ProtocolController);
//# sourceMappingURL=protocol.controller.js.map