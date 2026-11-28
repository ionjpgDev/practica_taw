var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Cliente } from './entities/cliente.entity.js';
let ClientesService = class ClientesService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    create(dto) {
        return this.repo.save(this.repo.create(dto));
    }
    findAll() {
        return this.repo.find();
    }
    async findOne(id) {
        const c = await this.repo.findOne({
            where: { idCliente: id },
            relations: { boletos: { funcion: true } },
        });
        if (!c)
            throw new NotFoundException(`El cliente con id ${id} no existe`);
        return c;
    }
    async update(id, dto) {
        const c = await this.findOne(id);
        Object.assign(c, dto);
        return this.repo.save(c);
    }
    async remove(id) {
        await this.findOne(id);
        await this.repo.softDelete(id);
        return { deleted: true };
    }
};
ClientesService = __decorate([
    Injectable(),
    __param(0, InjectRepository(Cliente))
], ClientesService);
export { ClientesService };
//# sourceMappingURL=clientes.service.js.map