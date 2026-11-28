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
import { Genero } from './entities/genero.entity.js';
let GenerosService = class GenerosService {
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
        const genero = await this.repo.findOne({
            where: { idGenero: id },
            relations: { peliculas: true },
        });
        if (!genero)
            throw new NotFoundException(`El género con id ${id} no existe`);
        return genero;
    }
    async update(id, dto) {
        const genero = await this.findOne(id);
        Object.assign(genero, dto);
        return this.repo.save(genero);
    }
    async remove(id) {
        await this.findOne(id);
        await this.repo.softDelete(id);
        return { deleted: true };
    }
};
GenerosService = __decorate([
    Injectable(),
    __param(0, InjectRepository(Genero))
], GenerosService);
export { GenerosService };
//# sourceMappingURL=generos.service.js.map