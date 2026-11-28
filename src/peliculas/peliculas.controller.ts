import { Body, Controller, Delete, Get, Inject, ParseIntPipe, Patch, Post, Param, ValidationPipe } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PeliculasService } from './peliculas.service.js';
import { CreatePeliculaDto } from './dto/create-pelicula.dto.js';
import { UpdatePeliculaDto } from './dto/update-pelicula.dto.js';
import { AsignarGenerosDto } from './dto/asignar-generos.dto.js';

@ApiTags('Películas')
@Controller('peliculas')
export class PeliculasController {
  constructor(@Inject(PeliculasService) private service: PeliculasService) {}

  @Post()
  create(@Body(new ValidationPipe({ expectedType: CreatePeliculaDto })) dto: CreatePeliculaDto) {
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
  update(@Param('id', ParseIntPipe) id: number, @Body(new ValidationPipe({ expectedType: UpdatePeliculaDto })) dto: UpdatePeliculaDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }

  @Post(':id/generos')
  asignar(@Param('id', ParseIntPipe) id: number, @Body(new ValidationPipe({ expectedType: AsignarGenerosDto })) dto: AsignarGenerosDto) {
    return this.service.asignarGeneros(id, dto.idGeneros);
  }

  @Delete(':id/generos/:idGenero')
  quitar(@Param('id', ParseIntPipe) id: number, @Param('idGenero', ParseIntPipe) idGenero: number) {
    return this.service.quitarGenero(id, idGenero);
  }
}
