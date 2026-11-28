import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Pelicula } from './entities/pelicula.entity.js';
import { Genero } from '../generos/entities/genero.entity.js';
import { CreatePeliculaDto } from './dto/create-pelicula.dto.js';
import { UpdatePeliculaDto } from './dto/update-pelicula.dto.js';
@Injectable()
export class PeliculasService {
  constructor(@InjectRepository(Pelicula) private repo: Repository<Pelicula>, @InjectRepository(Genero) private generoRepo: Repository<Genero>) {}
  async create(dto: CreatePeliculaDto) {
    const { idGeneros = [], ...datos } = dto;
    const generos = await this.obtenerGeneros(idGeneros);
    return this.repo.save(this.repo.create({ ...datos, generos }));
  }
  findAll() { return this.repo.find({ relations: { generos: true } }); }
  async findOne(id: number) { const pelicula = await this.repo.findOne({ where: { idPelicula: id }, relations: { generos: true, funciones: true } }); if (!pelicula) throw new NotFoundException(`La película con id ${id} no existe`); return pelicula; }
  async update(id: number, dto: UpdatePeliculaDto) { const pelicula = await this.findOne(id); const { idGeneros, ...datos } = dto; Object.assign(pelicula, datos); if (idGeneros) pelicula.generos = await this.obtenerGeneros(idGeneros); return this.repo.save(pelicula); }
  async remove(id: number) { await this.findOne(id); await this.repo.softDelete(id); return { deleted: true }; }
  async asignarGeneros(id: number, idGeneros: number[]) { const pelicula = await this.findOne(id); const nuevos = await this.obtenerGeneros(idGeneros); pelicula.generos = [...new Map([...(pelicula.generos ?? []), ...nuevos].map(g => [g.idGenero, g])).values()]; return this.repo.save(pelicula); }
  async quitarGenero(idPelicula: number, idGenero: number) { const pelicula = await this.findOne(idPelicula); await this.generoRepo.findOneBy({ idGenero }).then(g => { if (!g) throw new NotFoundException(`El género con id ${idGenero} no existe`); }); pelicula.generos = (pelicula.generos ?? []).filter(g => g.idGenero !== idGenero); return this.repo.save(pelicula); }
  private async obtenerGeneros(ids: number[]) { if (!ids.length) return []; const generos = await this.generoRepo.findBy({ idGenero: In(ids) }); const encontrados = new Set(generos.map(g => g.idGenero)); const faltante = ids.find(id => !encontrados.has(id)); if (faltante !== undefined) throw new NotFoundException(`El género con id ${faltante} no existe`); return generos; }
}
