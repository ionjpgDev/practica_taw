import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Funcion } from './entities/funcione.entity.js';
import { Sala } from '../salas/entities/sala.entity.js';
import { Pelicula } from '../peliculas/entities/pelicula.entity.js';
import { CreateFuncioneDto } from './dto/create-funcione.dto.js';
import { UpdateFuncioneDto } from './dto/update-funcione.dto.js';

@Injectable()
export class FuncionesService {
  constructor(
    @InjectRepository(Funcion) private repo: Repository<Funcion>,
    @InjectRepository(Sala) private salaRepo: Repository<Sala>,
    @InjectRepository(Pelicula) private peliculaRepo: Repository<Pelicula>,
  ) {}

  async create(dto: CreateFuncioneDto) {
    const sala = await this.salaRepo.findOneBy({ idSala: dto.idSala });
    if (!sala) throw new NotFoundException(`La sala con id ${dto.idSala} no existe`);

    const pelicula = await this.peliculaRepo.findOneBy({ idPelicula: dto.idPelicula });
    if (!pelicula) throw new NotFoundException(`La película con id ${dto.idPelicula} no existe`);

    return this.repo.save(
      this.repo.create({
        sala,
        pelicula,
        fechaHora: new Date(dto.fechaHora),
        precio: dto.precio.toFixed(2),
      }),
    );
  }

  findAll() {
    return this.repo.find({ relations: { sala: true, pelicula: true } });
  }

  async findOne(id: number) {
    const f = await this.repo.findOne({
      where: { idFuncion: id },
      relations: { sala: true, pelicula: true, boletos: { cliente: true } },
    });
    if (!f) throw new NotFoundException(`La función con id ${id} no existe`);
    return f;
  }

  async update(id: number, dto: UpdateFuncioneDto) {
    const f = await this.findOne(id);
    const datos: Partial<Funcion> = {};
    if (dto.fechaHora) datos.fechaHora = new Date(dto.fechaHora);
    if (dto.precio !== undefined) datos.precio = dto.precio.toFixed(2);

    if (dto.idSala !== undefined) {
      const sala = await this.salaRepo.findOneBy({ idSala: dto.idSala });
      if (!sala) throw new NotFoundException(`La sala con id ${dto.idSala} no existe`);
      f.sala = sala;
    }

    if (dto.idPelicula !== undefined) {
      const pelicula = await this.peliculaRepo.findOneBy({ idPelicula: dto.idPelicula });
      if (!pelicula) throw new NotFoundException(`La película con id ${dto.idPelicula} no existe`);
      f.pelicula = pelicula;
    }

    Object.assign(f, datos);
    return this.repo.save(f);
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.repo.softDelete(id);
    return { deleted: true };
  }
}
