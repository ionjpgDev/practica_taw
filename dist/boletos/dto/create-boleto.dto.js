var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNumber, IsOptional, IsPositive, Min } from 'class-validator';
export class CreateBoletoDto {
    idFuncion;
    idCliente;
    numeroAsiento;
    precioPagado;
}
__decorate([
    ApiProperty({ example: 1 }),
    IsInt(),
    Min(1)
], CreateBoletoDto.prototype, "idFuncion", void 0);
__decorate([
    ApiProperty({ example: 1 }),
    IsInt(),
    Min(1)
], CreateBoletoDto.prototype, "idCliente", void 0);
__decorate([
    ApiProperty({ example: 15 }),
    IsInt(),
    Min(1)
], CreateBoletoDto.prototype, "numeroAsiento", void 0);
__decorate([
    ApiPropertyOptional({ example: 8.50 }),
    IsOptional(),
    IsNumber({ maxDecimalPlaces: 2 }),
    IsPositive()
], CreateBoletoDto.prototype, "precioPagado", void 0);
//# sourceMappingURL=create-boleto.dto.js.map