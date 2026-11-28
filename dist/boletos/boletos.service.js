var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Boleto } from './entities/boleto.entity.js';
import { Funcion } from '../funciones/entities/funcione.entity.js';
import { Cliente } from '../clientes/entities/cliente.entity.js';
let BoletosService = class BoletosService {
    repo;
    funcionRepo;
    clienteRepo;
    constructor(repo, funcionRepo, clienteRepo) {
        this.repo = repo;
        this.funcionRepo = funcionRepo;
        this.clienteRepo = clienteRepo;
    }
    async create(dto) {
        const funcion = await this.funcionRepo.findOne({ where: { idFuncion: dto.idFuncion }, relations: { sala: true } });
        if (!funcion)
            throw new NotFoundException(`La función con id ${dto.idFuncion} no existe`);
        const cliente = await this.clienteRepo.findOneBy({ idCliente: dto.idCliente });
        if (!cliente)
            throw new NotFoundException(`El cliente con id ${dto.idCliente} no existe`);
        await this.validarAsiento(funcion, dto.numeroAsiento);
        const precio = dto.precioPagado ?? Number(funcion.precio);
        return this.repo.save(this.repo.create({ funcion, cliente, numeroAsiento: dto.numeroAsiento, precioPagado: precio.toFixed(2) }));
    }
    findAll() { return this.repo.find({ relations: { funcion: true, cliente: true } }); }
    async findOne(id) {
        const boleto = await this.repo.findOne({ where: { idBoleto: id }, relations: { funcion: { sala: true, pelicula: true }, cliente: true } });
        if (!boleto)
            throw new NotFoundException(`El boleto con id ${id} no existe`);
        return boleto;
    }
    async update(id, dto) {
        const boleto = await this.findOne(id);
        if (dto.idFuncion !== undefined) {
            const funcion = await this.funcionRepo.findOne({ where: { idFuncion: dto.idFuncion }, relations: { sala: true } });
            if (!funcion)
                throw new NotFoundException(`La función con id ${dto.idFuncion} no existe`);
            boleto.funcion = funcion;
        }
        if (dto.idCliente !== undefined) {
            const cliente = await this.clienteRepo.findOneBy({ idCliente: dto.idCliente });
            if (!cliente)
                throw new NotFoundException(`El cliente con id ${dto.idCliente} no existe`);
            boleto.cliente = cliente;
        }
        const funcionActual = await this.funcionRepo.findOne({ where: { idFuncion: boleto.funcion.idFuncion }, relations: { sala: true } });
        if (!funcionActual)
            throw new NotFoundException(`La función con id ${boleto.funcion.idFuncion} no existe`);
        if (dto.numeroAsiento !== undefined) {
            await this.validarAsiento(funcionActual, dto.numeroAsiento, id);
            boleto.numeroAsiento = dto.numeroAsiento;
        }
        if (dto.precioPagado !== undefined)
            boleto.precioPagado = dto.precioPagado.toFixed(2);
        return this.repo.save(boleto);
    }
    async remove(id) { await this.findOne(id); await this.repo.softDelete(id); return { deleted: true }; }
    async validarAsiento(funcion, numeroAsiento, excluirId) {
        if (numeroAsiento < 1 || numeroAsiento > funcion.sala.capacidad) {
            throw new BadRequestException(`El número de asiento debe estar entre 1 y ${funcion.sala.capacidad}`);
        }
        const ocupados = await this.repo.createQueryBuilder('boleto')
            .where('boleto.idFuncion = :idFuncion', { idFuncion: funcion.idFuncion })
            .andWhere('boleto.numeroAsiento = :numeroAsiento', { numeroAsiento });
        if (excluirId)
            ocupados.andWhere('boleto.idBoleto != :excluirId', { excluirId });
        if (await ocupados.getOne())
            throw new BadRequestException(`El asiento ${numeroAsiento} ya está ocupado para la función con id ${funcion.idFuncion}`);
    }
};
BoletosService = __decorate([
    Injectable(),
    __param(0, InjectRepository(Boleto)),
    __param(1, InjectRepository(Funcion)),
    __param(2, InjectRepository(Cliente))
], BoletosService);
export { BoletosService };
//# sourceMappingURL=boletos.service.js.map