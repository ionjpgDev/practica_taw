import { Body, Controller, Delete, Get, Inject, ParseIntPipe, Patch, Post, Param, ValidationPipe } from '@nestjs/common';
import { ApiBody, ApiTags } from '@nestjs/swagger';
import { BoletosService } from './boletos.service.js';
import { CreateBoletoDto } from './dto/create-boleto.dto.js';
import { UpdateBoletoDto } from './dto/update-boleto.dto.js';

@ApiTags('Boletos')
@Controller('boletos')
export class BoletosController {
  constructor(@Inject(BoletosService) private service: BoletosService) {}

  @Post()
  @ApiBody({ description: 'Datos de la venta del boleto', schema: { type: 'object', required: ['idFuncion', 'idCliente', 'numeroAsiento'], properties: { idFuncion: { type: 'integer', example: 1 }, idCliente: { type: 'integer', example: 1 }, numeroAsiento: { type: 'integer', example: 15 }, precioPagado: { type: 'number', example: 8.5 } } } })
  create(@Body(new ValidationPipe({ expectedType: CreateBoletoDto })) dto: CreateBoletoDto) { return this.service.create(dto); }

  @Get() findAll() { return this.service.findAll(); }
  @Get(':id') findOne(@Param('id', ParseIntPipe) id: number) { return this.service.findOne(id); }

  @Patch(':id')
  @ApiBody({ description: 'Datos parciales del boleto a actualizar', schema: { type: 'object', properties: { idFuncion: { type: 'integer' }, idCliente: { type: 'integer' }, numeroAsiento: { type: 'integer' }, precioPagado: { type: 'number' } } } })
  update(@Param('id', ParseIntPipe) id: number, @Body(new ValidationPipe({ expectedType: UpdateBoletoDto })) dto: UpdateBoletoDto) { return this.service.update(id, dto); }

  @Delete(':id') remove(@Param('id', ParseIntPipe) id: number) { return this.service.remove(id); }
}
