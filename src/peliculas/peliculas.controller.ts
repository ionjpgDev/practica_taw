import { Body, Controller, Delete, Get, Inject, ParseIntPipe, Patch, Post, Param, ValidationPipe } from '@nestjs/common';
import { ApiBody, ApiTags } from '@nestjs/swagger';
import { PeliculasService } from './peliculas.service.js';
import { CreatePeliculaDto } from './dto/create-pelicula.dto.js';
import { UpdatePeliculaDto } from './dto/update-pelicula.dto.js';
import { AsignarGenerosDto } from './dto/asignar-generos.dto.js';

@ApiTags('Películas')
@Controller('peliculas')
export class PeliculasController {
  constructor(@Inject(PeliculasService) private service: PeliculasService) {}

  @Post()
  @ApiBody({ description: 'Datos de la película y géneros opcionales', schema: { type: 'object', required: ['titulo', 'sinopsis', 'duracionMin', 'clasificacion'], properties: { titulo: { type: 'string', example: 'Interestelar' }, sinopsis: { type: 'string' }, duracionMin: { type: 'integer', example: 169 }, clasificacion: { type: 'string', enum: ['ATP', '+13', '+18'] }, idGeneros: { type: 'array', items: { type: 'integer' }, example: [1, 2] } } } })
  create(@Body(new ValidationPipe({ expectedType: CreatePeliculaDto })) dto: CreatePeliculaDto) { return this.service.create(dto); }

  @Get() findAll() { return this.service.findAll(); }
  @Get(':id') findOne(@Param('id', ParseIntPipe) id: number) { return this.service.findOne(id); }

  @Patch(':id')
  @ApiBody({ description: 'Datos parciales de la película a actualizar', schema: { type: 'object', properties: { titulo: { type: 'string' }, sinopsis: { type: 'string' }, duracionMin: { type: 'integer' }, clasificacion: { type: 'string', enum: ['ATP', '+13', '+18'] }, idGeneros: { type: 'array', items: { type: 'integer' } } } } })
  update(@Param('id', ParseIntPipe) id: number, @Body(new ValidationPipe({ expectedType: UpdatePeliculaDto })) dto: UpdatePeliculaDto) { return this.service.update(id, dto); }

  @Delete(':id') remove(@Param('id', ParseIntPipe) id: number) { return this.service.remove(id); }

  @Post(':id/generos')
  @ApiBody({ description: 'Arreglo de identificadores de géneros', schema: { type: 'object', required: ['idGeneros'], properties: { idGeneros: { type: 'array', items: { type: 'integer' }, example: [1, 2] } } } })
  asignar(@Param('id', ParseIntPipe) id: number, @Body(new ValidationPipe({ expectedType: AsignarGenerosDto })) dto: AsignarGenerosDto) { return this.service.asignarGeneros(id, dto.idGeneros); }

  @Delete(':id/generos/:idGenero') quitar(@Param('id', ParseIntPipe) id: number, @Param('idGenero', ParseIntPipe) idGenero: number) { return this.service.quitarGenero(id, idGenero); }
}
