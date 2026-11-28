import { Body, Controller, Delete, Get, Inject, ParseIntPipe, Patch, Post, Param, ValidationPipe } from '@nestjs/common';
import { ApiBody, ApiCreatedResponse, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { SalasService } from './salas.service.js';
import { CreateSalaDto } from './dto/create-sala.dto.js';
import { UpdateSalaDto } from './dto/update-sala.dto.js';

@ApiTags('Salas')
@Controller('salas')
export class SalasController {
  constructor(@Inject(SalasService) private readonly service: SalasService) {}

  @Post()
  @ApiBody({ description: 'Datos de la sala a crear', schema: { type: 'object', required: ['nombre', 'capacidad', 'tipo'], properties: { nombre: { type: 'string', example: 'Sala 1' }, capacidad: { type: 'integer', example: 120 }, tipo: { type: 'string', enum: ['2D', '3D', 'IMAX'], example: '3D' } } } })
  @ApiCreatedResponse({ description: 'Sala creada' })
  create(@Body(new ValidationPipe({ expectedType: CreateSalaDto })) dto: CreateSalaDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiOkResponse({ description: 'Listado de salas' })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOkResponse({ description: 'Sala con sus funciones' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiBody({ description: 'Datos parciales de la sala a actualizar', schema: { type: 'object', properties: { nombre: { type: 'string' }, capacidad: { type: 'integer' }, tipo: { type: 'string', enum: ['2D', '3D', 'IMAX'] } } } })
  update(@Param('id', ParseIntPipe) id: number, @Body(new ValidationPipe({ expectedType: UpdateSalaDto })) dto: UpdateSalaDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
