var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsIn, IsInt, IsOptional, IsPositive, IsString } from 'class-validator';
export class CreatePeliculaDto {
    titulo;
    sinopsis;
    duracionMin;
    clasificacion;
    idGeneros;
}
__decorate([
    ApiProperty({ example: 'Interestelar' }),
    IsString()
], CreatePeliculaDto.prototype, "titulo", void 0);
__decorate([
    ApiProperty({ example: 'Viaje espacial...' }),
    IsString()
], CreatePeliculaDto.prototype, "sinopsis", void 0);
__decorate([
    ApiProperty({ example: 169 }),
    IsInt(),
    IsPositive()
], CreatePeliculaDto.prototype, "duracionMin", void 0);
__decorate([
    ApiProperty({ enum: ['ATP', '+13', '+18'], example: '+13' }),
    IsIn(['ATP', '+13', '+18'])
], CreatePeliculaDto.prototype, "clasificacion", void 0);
__decorate([
    ApiPropertyOptional({ type: [Number], example: [1, 2] }),
    IsOptional(),
    IsArray(),
    IsInt({ each: true })
], CreatePeliculaDto.prototype, "idGeneros", void 0);
//# sourceMappingURL=create-pelicula.dto.js.map