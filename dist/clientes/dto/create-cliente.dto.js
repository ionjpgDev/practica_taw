var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';
export class CreateClienteDto {
    nombres;
    paterno;
    materno;
    email;
}
__decorate([
    ApiProperty({ example: 'Ana' }),
    IsString(),
    MinLength(1)
], CreateClienteDto.prototype, "nombres", void 0);
__decorate([
    ApiProperty({ example: 'García' }),
    IsString()
], CreateClienteDto.prototype, "paterno", void 0);
__decorate([
    ApiProperty({ example: 'López' }),
    IsString()
], CreateClienteDto.prototype, "materno", void 0);
__decorate([
    ApiProperty({ example: 'ana@example.com' }),
    IsEmail()
], CreateClienteDto.prototype, "email", void 0);
//# sourceMappingURL=create-cliente.dto.js.map