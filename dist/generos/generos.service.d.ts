import { Repository } from 'typeorm';
import { Genero } from './entities/genero.entity.js';
import { CreateGeneroDto } from './dto/create-genero.dto.js';
import { UpdateGeneroDto } from './dto/update-genero.dto.js';
export declare class GenerosService {
    private repo;
    constructor(repo: Repository<Genero>);
    create(dto: CreateGeneroDto): Promise<Genero>;
    findAll(): Promise<Genero[]>;
    findOne(id: number): Promise<Genero>;
    update(id: number, dto: UpdateGeneroDto): Promise<Genero>;
    remove(id: number): Promise<{
        deleted: boolean;
    }>;
}
