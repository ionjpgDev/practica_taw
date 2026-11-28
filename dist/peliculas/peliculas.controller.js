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
import { PeliculasService } from './peliculas.service.js';
import { CreatePeliculaDto } from './dto/create-pelicula.dto.js';
import { UpdatePeliculaDto } from './dto/update-pelicula.dto.js';
import { AsignarGenerosDto } from './dto/asignar-generos.dto.js';
let PeliculasController = class PeliculasController {
    service;
    constructor(service) {
        this.service = service;
    }
    create(dto) { return this.service.create(dto); }
    findAll() { return this.service.findAll(); }
    findOne(id) { return this.service.findOne(id); }
    update(id, dto) { return this.service.update(id, dto); }
    remove(id) { return this.service.remove(id); }
    asignar(id, dto) { return this.service.asignarGeneros(id, dto.idGeneros); }
    quitar(id, idGenero) { return this.service.quitarGenero(id, idGenero); }
};
__decorate([
    Post(),
    ApiBody({ description: 'Datos de la película y géneros opcionales', schema: { type: 'object', required: ['titulo', 'sinopsis', 'duracionMin', 'clasificacion'], properties: { titulo: { type: 'string', example: 'Interestelar' }, sinopsis: { type: 'string' }, duracionMin: { type: 'integer', example: 169 }, clasificacion: { type: 'string', enum: ['ATP', '+13', '+18'] }, idGeneros: { type: 'array', items: { type: 'integer' }, example: [1, 2] } } } }),
    __param(0, Body(new ValidationPipe({ expectedType: CreatePeliculaDto })))
], PeliculasController.prototype, "create", null);
__decorate([
    Get()
], PeliculasController.prototype, "findAll", null);
__decorate([
    Get(':id'),
    __param(0, Param('id', ParseIntPipe))
], PeliculasController.prototype, "findOne", null);
__decorate([
    Patch(':id'),
    ApiBody({ description: 'Datos parciales de la película a actualizar', schema: { type: 'object', properties: { titulo: { type: 'string' }, sinopsis: { type: 'string' }, duracionMin: { type: 'integer' }, clasificacion: { type: 'string', enum: ['ATP', '+13', '+18'] }, idGeneros: { type: 'array', items: { type: 'integer' } } } } }),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body(new ValidationPipe({ expectedType: UpdatePeliculaDto })))
], PeliculasController.prototype, "update", null);
__decorate([
    Delete(':id'),
    __param(0, Param('id', ParseIntPipe))
], PeliculasController.prototype, "remove", null);
__decorate([
    Post(':id/generos'),
    ApiBody({ description: 'Arreglo de identificadores de géneros', schema: { type: 'object', required: ['idGeneros'], properties: { idGeneros: { type: 'array', items: { type: 'integer' }, example: [1, 2] } } } }),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body(new ValidationPipe({ expectedType: AsignarGenerosDto })))
], PeliculasController.prototype, "asignar", null);
__decorate([
    Delete(':id/generos/:idGenero'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Param('idGenero', ParseIntPipe))
], PeliculasController.prototype, "quitar", null);
PeliculasController = __decorate([
    ApiTags('Películas'),
    Controller('peliculas'),
    __param(0, Inject(PeliculasService))
], PeliculasController);
export { PeliculasController };
//# sourceMappingURL=peliculas.controller.js.map