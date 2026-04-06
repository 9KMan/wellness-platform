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
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetProgressDto = exports.SkipActionDto = exports.CompleteActionDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const client_1 = require("@prisma/client");
class CompleteActionDto {
    actionId;
    pillar;
}
exports.CompleteActionDto = CompleteActionDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CompleteActionDto.prototype, "actionId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: client_1.Pillar }),
    (0, class_validator_1.IsEnum)(client_1.Pillar),
    __metadata("design:type", String)
], CompleteActionDto.prototype, "pillar", void 0);
class SkipActionDto {
    actionId;
    pillar;
    reason;
}
exports.SkipActionDto = SkipActionDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], SkipActionDto.prototype, "actionId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: client_1.Pillar }),
    (0, class_validator_1.IsEnum)(client_1.Pillar),
    __metadata("design:type", String)
], SkipActionDto.prototype, "pillar", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Too tired today' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SkipActionDto.prototype, "reason", void 0);
class GetProgressDto {
    days;
}
exports.GetProgressDto = GetProgressDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: 7 }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], GetProgressDto.prototype, "days", void 0);
//# sourceMappingURL=protocol.dto.js.map