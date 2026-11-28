var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, Delete, Get, Inject, ParseIntPipe, Patch, Post, Param, ValidationPipe } from '@nestjs/common';
import { ApiBody, ApiCreatedResponse, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { SalasService } from './salas.service.js';
import { CreateSalaDto } from './dto/create-sala.dto.js';
import { UpdateSalaDto } from './dto/update-sala.dto.js';
let SalasController = class SalasController {
    service;
    constructor(service) {
        this.service = service;
    }
    create(dto) {
        return this.service.create(dto);
    }
    findAll() {
        return this.service.findAll();
    }
    findOne(id) {
        return this.service.findOne(id);
    }
    update(id, dto) {
        return this.service.update(id, dto);
    }
    remove(id) {
        return this.service.remove(id);
    }
};
__decorate([
    Post(),
    ApiBody({ description: 'Datos de la sala a crear', schema: { type: 'object', required: ['nombre', 'capacidad', 'tipo'], properties: { nombre: { type: 'string', example: 'Sala 1' }, capacidad: { type: 'integer', example: 120 }, tipo: { type: 'string', enum: ['2D', '3D', 'IMAX'], example: '3D' } } } }),
    ApiCreatedResponse({ description: 'Sala creada' }),
    __param(0, Body(new ValidationPipe({ expectedType: CreateSalaDto })))
], SalasController.prototype, "create", null);
__decorate([
    Get(),
    ApiOkResponse({ description: 'Listado de salas' })
], SalasController.prototype, "findAll", null);
__decorate([
    Get(':id'),
    ApiOkResponse({ description: 'Sala con sus funciones' }),
    __param(0, Param('id', ParseIntPipe))
], SalasController.prototype, "findOne", null);
__decorate([
    Patch(':id'),
    ApiBody({ description: 'Datos parciales de la sala a actualizar', schema: { type: 'object', properties: { nombre: { type: 'string' }, capacidad: { type: 'integer' }, tipo: { type: 'string', enum: ['2D', '3D', 'IMAX'] } } } }),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body(new ValidationPipe({ expectedType: UpdateSalaDto })))
], SalasController.prototype, "update", null);
__decorate([
    Delete(':id'),
    __param(0, Param('id', ParseIntPipe))
], SalasController.prototype, "remove", null);
SalasController = __decorate([
    ApiTags('Salas'),
    Controller('salas'),
    __param(0, Inject(SalasService))
], SalasController);
export { SalasController };
//# sourceMappingURL=salas.controller.js.map