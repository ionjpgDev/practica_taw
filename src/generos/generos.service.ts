import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Genero } from './entities/genero.entity.js';
import { CreateGeneroDto } from './dto/create-genero.dto.js';
import { UpdateGeneroDto } from './dto/update-genero.dto.js';

@Injectable()
export class GenerosService {
  constructor(@InjectRepository(Genero) private repo: Repository<Genero>) {}

  create(dto: CreateGeneroDto) {
    return this.repo.save(this.repo.create(dto));
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const genero = await this.repo.findOne({
      where: { idGenero: id },
      relations: { peliculas: true },
    });
    if (!genero)
      throw new NotFoundException(`El género con id ${id} no existe`);
    return genero;
  }

  async update(id: number, dto: UpdateGeneroDto) {
    const genero = await this.findOne(id);
    Object.assign(genero, dto);
    return this.repo.save(genero);
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.repo.softDelete(id);
    return { deleted: true };
  }
}
