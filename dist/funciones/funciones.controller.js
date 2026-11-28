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
import { ApiBody, ApiTags } from '@nestjs/swagger';
import { FuncionesService } from './funciones.service.js';
import { CreateFuncioneDto } from './dto/create-funcione.dto.js';
import { UpdateFuncioneDto } from './dto/update-funcione.dto.js';
let FuncionesController = class FuncionesController {
    service;
    constructor(service) {
        this.service = service;
    }
    create(dto) { return this.service.create(dto); }
    findAll() { return this.service.findAll(); }
    findOne(id) { return this.service.findOne(id); }
    update(id, dto) { return this.service.update(id, dto); }
    remove(id) { return this.service.remove(id); }
};
__decorate([
    Post(),
    ApiBody({ description: 'Datos de la función a crear', schema: { type: 'object', required: ['idSala', 'idPelicula', 'fechaHora', 'precio'], properties: { idSala: { type: 'integer', example: 1 }, idPelicula: { type: 'integer', example: 1 }, fechaHora: { type: 'string', format: 'date-time', example: '2026-12-20T18:30:00.000Z' }, precio: { type: 'number', example: 8.5 } } } }),
    __param(0, Body(new ValidationPipe({ expectedType: CreateFuncioneDto })))
], FuncionesController.prototype, "create", null);
__decorate([
    Get()
], FuncionesController.prototype, "findAll", null);
__decorate([
    Get(':id'),
    __param(0, Param('id', ParseIntPipe))
], FuncionesController.prototype, "findOne", null);
__decorate([
    Patch(':id'),
    ApiBody({ description: 'Datos parciales de la función a actualizar', schema: { type: 'object', properties: { idSala: { type: 'integer' }, idPelicula: { type: 'integer' }, fechaHora: { type: 'string', format: 'date-time' }, precio: { type: 'number' } } } }),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body(new ValidationPipe({ expectedType: UpdateFuncioneDto })))
], FuncionesController.prototype, "update", null);
__decorate([
    Delete(':id'),
    __param(0, Param('id', ParseIntPipe))
], FuncionesController.prototype, "remove", null);
FuncionesController = __decorate([
    ApiTags('Funciones'),
    Controller('funciones'),
    __param(0, Inject(FuncionesService))
], FuncionesController);
export { FuncionesController };
//# sourceMappingURL=funciones.controller.js.map