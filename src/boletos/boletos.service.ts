import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Boleto } from './entities/boleto.entity.js';
import { Funcion } from '../funciones/entities/funcione.entity.js';
import { Cliente } from '../clientes/entities/cliente.entity.js';
import { CreateBoletoDto } from './dto/create-boleto.dto.js';
import { UpdateBoletoDto } from './dto/update-boleto.dto.js';

@Injectable()
export class BoletosService {
  constructor(
    @InjectRepository(Boleto) private repo: Repository<Boleto>,
    @InjectRepository(Funcion) private funcionRepo: Repository<Funcion>,
    @InjectRepository(Cliente) private clienteRepo: Repository<Cliente>,
  ) {}

  async create(dto: CreateBoletoDto) {
    const funcion = await this.funcionRepo.findOne({ where: { idFuncion: dto.idFuncion }, relations: { sala: true } });
    if (!funcion) throw new NotFoundException(`La función con id ${dto.idFuncion} no existe`);
    const cliente = await this.clienteRepo.findOneBy({ idCliente: dto.idCliente });
    if (!cliente) throw new NotFoundException(`El cliente con id ${dto.idCliente} no existe`);
    await this.validarAsiento(funcion, dto.numeroAsiento);
    const precio = dto.precioPagado ?? Number(funcion.precio);
    return this.repo.save(this.repo.create({ funcion, cliente, numeroAsiento: dto.numeroAsiento, precioPagado: precio.toFixed(2) }));
  }

  findAll() { return this.repo.find({ relations: { funcion: true, cliente: true } }); }

  async findOne(id: number) {
    const boleto = await this.repo.findOne({ where: { idBoleto: id }, relations: { funcion: { sala: true, pelicula: true }, cliente: true } });
    if (!boleto) throw new NotFoundException(`El boleto con id ${id} no existe`);
    return boleto;
  }

  async update(id: number, dto: UpdateBoletoDto) {
    const boleto = await this.findOne(id);
    if (dto.idFuncion !== undefined) {
      const funcion = await this.funcionRepo.findOne({ where: { idFuncion: dto.idFuncion }, relations: { sala: true } });
      if (!funcion) throw new NotFoundException(`La función con id ${dto.idFuncion} no existe`);
      boleto.funcion = funcion;
    }
    if (dto.idCliente !== undefined) {
      const cliente = await this.clienteRepo.findOneBy({ idCliente: dto.idCliente });
      if (!cliente) throw new NotFoundException(`El cliente con id ${dto.idCliente} no existe`);
      boleto.cliente = cliente;
    }
    const funcionActual = await this.funcionRepo.findOne({ where: { idFuncion: boleto.funcion.idFuncion }, relations: { sala: true } });
    if (!funcionActual) throw new NotFoundException(`La función con id ${boleto.funcion.idFuncion} no existe`);
    if (dto.numeroAsiento !== undefined) {
      await this.validarAsiento(funcionActual, dto.numeroAsiento, id);
      boleto.numeroAsiento = dto.numeroAsiento;
    }
    if (dto.precioPagado !== undefined) boleto.precioPagado = dto.precioPagado.toFixed(2);
    return this.repo.save(boleto);
  }

  async remove(id: number) { await this.findOne(id); await this.repo.softDelete(id); return { deleted: true }; }

  private async validarAsiento(funcion: Funcion, numeroAsiento: number, excluirId?: number) {
    if (numeroAsiento < 1 || numeroAsiento > funcion.sala.capacidad) {
      throw new BadRequestException(`El número de asiento debe estar entre 1 y ${funcion.sala.capacidad}`);
    }
    const ocupados = await this.repo.createQueryBuilder('boleto')
      .where('boleto.idFuncion = :idFuncion', { idFuncion: funcion.idFuncion })
      .andWhere('boleto.numeroAsiento = :numeroAsiento', { numeroAsiento });
    if (excluirId) ocupados.andWhere('boleto.idBoleto != :excluirId', { excluirId });
    if (await ocupados.getOne()) throw new BadRequestException(`El asiento ${numeroAsiento} ya está ocupado para la función con id ${funcion.idFuncion}`);
  }
}
