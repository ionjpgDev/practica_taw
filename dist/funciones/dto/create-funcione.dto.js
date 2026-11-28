var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsInt, IsNumber, IsPositive, Min } from 'class-validator';
export class CreateFuncioneDto {
    idSala;
    idPelicula;
    fechaHora;
    precio;
}
__decorate([
    ApiProperty({ example: 1 }),
    IsInt(),
    Min(1)
], CreateFuncioneDto.prototype, "idSala", void 0);
__decorate([
    ApiProperty({ example: 1 }),
    IsInt(),
    Min(1)
], CreateFuncioneDto.prototype, "idPelicula", void 0);
__decorate([
    ApiProperty({ example: '2026-12-20T18:30:00.000Z' }),
    IsDateString()
], CreateFuncioneDto.prototype, "fechaHora", void 0);
__decorate([
    ApiProperty({ example: 8.50 }),
    IsNumber({ maxDecimalPlaces: 2 }),
    IsPositive()
], CreateFuncioneDto.prototype, "precio", void 0);
//# sourceMappingURL=create-funcione.dto.js.map