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
import { BoletosService } from './boletos.service.js';
import { CreateBoletoDto } from './dto/create-boleto.dto.js';
import { UpdateBoletoDto } from './dto/update-boleto.dto.js';
let BoletosController = class BoletosController {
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
    ApiBody({ description: 'Datos de la venta del boleto', schema: { type: 'object', required: ['idFuncion', 'idCliente', 'numeroAsiento'], properties: { idFuncion: { type: 'integer', example: 1 }, idCliente: { type: 'integer', example: 1 }, numeroAsiento: { type: 'integer', example: 15 }, precioPagado: { type: 'number', example: 8.5 } } } }),
    __param(0, Body(new ValidationPipe({ expectedType: CreateBoletoDto })))
], BoletosController.prototype, "create", null);
__decorate([
    Get()
], BoletosController.prototype, "findAll", null);
__decorate([
    Get(':id'),
    __param(0, Param('id', ParseIntPipe))
], BoletosController.prototype, "findOne", null);
__decorate([
    Patch(':id'),
    ApiBody({ description: 'Datos parciales del boleto a actualizar', schema: { type: 'object', properties: { idFuncion: { type: 'integer' }, idCliente: { type: 'integer' }, numeroAsiento: { type: 'integer' }, precioPagado: { type: 'number' } } } }),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body(new ValidationPipe({ expectedType: UpdateBoletoDto })))
], BoletosController.prototype, "update", null);
__decorate([
    Delete(':id'),
    __param(0, Param('id', ParseIntPipe))
], BoletosController.prototype, "remove", null);
BoletosController = __decorate([
    ApiTags('Boletos'),
    Controller('boletos'),
    __param(0, Inject(BoletosService))
], BoletosController);
export { BoletosController };
//# sourceMappingURL=boletos.controller.js.map