import { Body, Controller, Delete, Get, Inject, ParseIntPipe, Patch, Post, Param, ValidationPipe } from '@nestjs/common';
import { ApiBody, ApiTags } from '@nestjs/swagger';
import { FuncionesService } from './funciones.service.js';
import { CreateFuncioneDto } from './dto/create-funcione.dto.js';
import { UpdateFuncioneDto } from './dto/update-funcione.dto.js';

@ApiTags('Funciones')
@Controller('funciones')
export class FuncionesController {
  constructor(@Inject(FuncionesService) private service: FuncionesService) {}

  @Post()
  @ApiBody({ description: 'Datos de la función a crear', schema: { type: 'object', required: ['idSala', 'idPelicula', 'fechaHora', 'precio'], properties: { idSala: { type: 'integer', example: 1 }, idPelicula: { type: 'integer', example: 1 }, fechaHora: { type: 'string', format: 'date-time', example: '2026-12-20T18:30:00.000Z' }, precio: { type: 'number', example: 8.5 } } } })
  create(@Body(new ValidationPipe({ expectedType: CreateFuncioneDto })) dto: CreateFuncioneDto) { return this.service.create(dto); }

  @Get() findAll() { return this.service.findAll(); }
  @Get(':id') findOne(@Param('id', ParseIntPipe) id: number) { return this.service.findOne(id); }

  @Patch(':id')
  @ApiBody({ description: 'Datos parciales de la función a actualizar', schema: { type: 'object', properties: { idSala: { type: 'integer' }, idPelicula: { type: 'integer' }, fechaHora: { type: 'string', format: 'date-time' }, precio: { type: 'number' } } } })
  update(@Param('id', ParseIntPipe) id: number, @Body(new ValidationPipe({ expectedType: UpdateFuncioneDto })) dto: UpdateFuncioneDto) { return this.service.update(id, dto); }

  @Delete(':id') remove(@Param('id', ParseIntPipe) id: number) { return this.service.remove(id); }
}
