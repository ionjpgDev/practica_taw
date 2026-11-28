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
import { ClientesService } from './clientes.service.js';
import { CreateClienteDto } from './dto/create-cliente.dto.js';
import { UpdateClienteDto } from './dto/update-cliente.dto.js';
let ClientesController = class ClientesController {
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
    ApiBody({ description: 'Datos del cliente a crear', schema: { type: 'object', required: ['nombres', 'paterno', 'materno', 'email'], properties: { nombres: { type: 'string', example: 'Ana' }, paterno: { type: 'string', example: 'García' }, materno: { type: 'string', example: 'López' }, email: { type: 'string', format: 'email', example: 'ana@example.com' } } } }),
    __param(0, Body(new ValidationPipe({ expectedType: CreateClienteDto })))
], ClientesController.prototype, "create", null);
__decorate([
    Get()
], ClientesController.prototype, "findAll", null);
__decorate([
    Get(':id'),
    __param(0, Param('id', ParseIntPipe))
], ClientesController.prototype, "findOne", null);
__decorate([
    Patch(':id'),
    ApiBody({ description: 'Datos parciales del cliente a actualizar', schema: { type: 'object', properties: { nombres: { type: 'string' }, paterno: { type: 'string' }, materno: { type: 'string' }, email: { type: 'string', format: 'email' } } } }),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body(new ValidationPipe({ expectedType: UpdateClienteDto })))
], ClientesController.prototype, "update", null);
__decorate([
    Delete(':id'),
    __param(0, Param('id', ParseIntPipe))
], ClientesController.prototype, "remove", null);
ClientesController = __decorate([
    ApiTags('Clientes'),
    Controller('clientes'),
    __param(0, Inject(ClientesService))
], ClientesController);
export { ClientesController };
//# sourceMappingURL=clientes.controller.js.map