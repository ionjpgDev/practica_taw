import { Body, Controller, Delete, Get, Inject, ParseIntPipe, Patch, Post, Param, ValidationPipe } from '@nestjs/common';
import { ApiBody, ApiTags } from '@nestjs/swagger';
import { GenerosService } from './generos.service.js';
import { CreateGeneroDto } from './dto/create-genero.dto.js';
import { UpdateGeneroDto } from './dto/update-genero.dto.js';

@ApiTags('Géneros')
@Controller('generos')
export class GenerosController {
  constructor(@Inject(GenerosService) private service: GenerosService) {}

  @Post()
  @ApiBody({ description: 'Datos del género a crear', schema: { type: 'object', required: ['nombre', 'descripcion'], properties: { nombre: { type: 'string', example: 'Acción' }, descripcion: { type: 'string', example: 'Películas con acción' } } } })
  create(@Body(new ValidationPipe({ expectedType: CreateGeneroDto })) dto: CreateGeneroDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiBody({ description: 'Datos parciales del género a actualizar', schema: { type: 'object', properties: { nombre: { type: 'string' }, descripcion: { type: 'string' } } } })
  update(@Param('id', ParseIntPipe) id: number, @Body(new ValidationPipe({ expectedType: UpdateGeneroDto })) dto: UpdateGeneroDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
