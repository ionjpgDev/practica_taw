var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { ApiProperty } from '@nestjs/swagger';
import { IsIn, IsInt, IsPositive, IsString, MinLength } from 'class-validator';
export class CreateSalaDto {
    nombre;
    capacidad;
    tipo;
}
__decorate([
    ApiProperty({ example: 'Sala 1' }),
    IsString(),
    MinLength(1)
], CreateSalaDto.prototype, "nombre", void 0);
__decorate([
    ApiProperty({ example: 120 }),
    IsInt(),
    IsPositive()
], CreateSalaDto.prototype, "capacidad", void 0);
__decorate([
    ApiProperty({ enum: ['2D', '3D', 'IMAX'], example: '3D' }),
    IsIn(['2D', '3D', 'IMAX'])
], CreateSalaDto.prototype, "tipo", void 0);
//# sourceMappingURL=create-sala.dto.js.map