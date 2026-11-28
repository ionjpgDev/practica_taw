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
import { Funcion } from './entities/funcione.entity.js';
import { Sala } from '../salas/entities/sala.entity.js';
import { Pelicula } from '../peliculas/entities/pelicula.entity.js';
let FuncionesService = class FuncionesService {
    repo;
    salaRepo;
    peliculaRepo;
    constructor(repo, salaRepo, peliculaRepo) {
        this.repo = repo;
        this.salaRepo = salaRepo;
        this.peliculaRepo = peliculaRepo;
    }
    async create(dto) {
        const sala = await this.salaRepo.findOneBy({ idSala: dto.idSala });
        if (!sala)
            throw new NotFoundException(`La sala con id ${dto.idSala} no existe`);
        const pelicula = await this.peliculaRepo.findOneBy({ idPelicula: dto.idPelicula });
        if (!pelicula)
            throw new NotFoundException(`La película con id ${dto.idPelicula} no existe`);
        return this.repo.save(this.repo.create({
            sala,
            pelicula,
            fechaHora: new Date(dto.fechaHora),
            precio: dto.precio.toFixed(2),
        }));
    }
    findAll() {
        return this.repo.find({ relations: { sala: true, pelicula: true } });
    }
    async findOne(id) {
        const f = await this.repo.findOne({
            where: { idFuncion: id },
            relations: { sala: true, pelicula: true, boletos: { cliente: true } },
        });
        if (!f)
            throw new NotFoundException(`La función con id ${id} no existe`);
        return f;
    }
    async update(id, dto) {
        const f = await this.findOne(id);
        const datos = {};
        if (dto.fechaHora)
            datos.fechaHora = new Date(dto.fechaHora);
        if (dto.precio !== undefined)
            datos.precio = dto.precio.toFixed(2);
        if (dto.idSala !== undefined) {
            const sala = await this.salaRepo.findOneBy({ idSala: dto.idSala });
            if (!sala)
                throw new NotFoundException(`La sala con id ${dto.idSala} no existe`);
            f.sala = sala;
        }
        if (dto.idPelicula !== undefined) {
            const pelicula = await this.peliculaRepo.findOneBy({ idPelicula: dto.idPelicula });
            if (!pelicula)
                throw new NotFoundException(`La película con id ${dto.idPelicula} no existe`);
            f.pelicula = pelicula;
        }
        Object.assign(f, datos);
        return this.repo.save(f);
    }
    async remove(id) {
        await this.findOne(id);
        await this.repo.softDelete(id);
        return { deleted: true };
    }
};
FuncionesService = __decorate([
    Injectable(),
    __param(0, InjectRepository(Funcion)),
    __param(1, InjectRepository(Sala)),
    __param(2, InjectRepository(Pelicula))
], FuncionesService);
export { FuncionesService };
//# sourceMappingURL=funciones.service.js.map