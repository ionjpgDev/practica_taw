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
import { In } from 'typeorm';
import { Pelicula } from './entities/pelicula.entity.js';
import { Genero } from '../generos/entities/genero.entity.js';
let PeliculasService = class PeliculasService {
    repo;
    generoRepo;
    constructor(repo, generoRepo) {
        this.repo = repo;
        this.generoRepo = generoRepo;
    }
    async create(dto) {
        const { idGeneros = [], ...datos } = dto;
        const generos = await this.obtenerGeneros(idGeneros);
        return this.repo.save(this.repo.create({ ...datos, generos }));
    }
    findAll() { return this.repo.find({ relations: { generos: true } }); }
    async findOne(id) { const pelicula = await this.repo.findOne({ where: { idPelicula: id }, relations: { generos: true, funciones: true } }); if (!pelicula)
        throw new NotFoundException(`La película con id ${id} no existe`); return pelicula; }
    async update(id, dto) { const pelicula = await this.findOne(id); const { idGeneros, ...datos } = dto; Object.assign(pelicula, datos); if (idGeneros)
        pelicula.generos = await this.obtenerGeneros(idGeneros); return this.repo.save(pelicula); }
    async remove(id) { await this.findOne(id); await this.repo.softDelete(id); return { deleted: true }; }
    async asignarGeneros(id, idGeneros) { const pelicula = await this.findOne(id); const nuevos = await this.obtenerGeneros(idGeneros); pelicula.generos = [...new Map([...(pelicula.generos ?? []), ...nuevos].map(g => [g.idGenero, g])).values()]; return this.repo.save(pelicula); }
    async quitarGenero(idPelicula, idGenero) { const pelicula = await this.findOne(idPelicula); await this.generoRepo.findOneBy({ idGenero }).then(g => { if (!g)
        throw new NotFoundException(`El género con id ${idGenero} no existe`); }); pelicula.generos = (pelicula.generos ?? []).filter(g => g.idGenero !== idGenero); return this.repo.save(pelicula); }
    async obtenerGeneros(ids) { if (!ids.length)
        return []; const generos = await this.generoRepo.findBy({ idGenero: In(ids) }); const encontrados = new Set(generos.map(g => g.idGenero)); const faltante = ids.find(id => !encontrados.has(id)); if (faltante !== undefined)
        throw new NotFoundException(`El género con id ${faltante} no existe`); return generos; }
};
PeliculasService = __decorate([
    Injectable(),
    __param(0, InjectRepository(Pelicula)),
    __param(1, InjectRepository(Genero))
], PeliculasService);
export { PeliculasService };
//# sourceMappingURL=peliculas.service.js.map