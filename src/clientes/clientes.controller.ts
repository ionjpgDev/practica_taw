import { Body, Controller, Delete, Get, Inject, ParseIntPipe, Patch, Post, Param, ValidationPipe } from '@nestjs/common';
import { ApiBody, ApiTags } from '@nestjs/swagger';
import { ClientesService } from './clientes.service.js';
import { CreateClienteDto } from './dto/create-cliente.dto.js';
import { UpdateClienteDto } from './dto/update-cliente.dto.js';

@ApiTags('Clientes')
@Controller('clientes')
export class ClientesController {
  constructor(@Inject(ClientesService) private service: ClientesService) {}

  @Post()
  @ApiBody({ description: 'Datos del cliente a crear', schema: { type: 'object', required: ['nombres', 'paterno', 'materno', 'email'], properties: { nombres: { type: 'string', example: 'Ana' }, paterno: { type: 'string', example: 'García' }, materno: { type: 'string', example: 'López' }, email: { type: 'string', format: 'email', example: 'ana@example.com' } } } })
  create(@Body(new ValidationPipe({ expectedType: CreateClienteDto })) dto: CreateClienteDto) {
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
  @ApiBody({ description: 'Datos parciales del cliente a actualizar', schema: { type: 'object', properties: { nombres: { type: 'string' }, paterno: { type: 'string' }, materno: { type: 'string' }, email: { type: 'string', format: 'email' } } } })
  update(@Param('id', ParseIntPipe) id: number, @Body(new ValidationPipe({ expectedType: UpdateClienteDto })) dto: UpdateClienteDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
