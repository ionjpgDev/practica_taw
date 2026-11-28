import { Repository } from 'typeorm';
import { Funcion } from './entities/funcione.entity.js';
import { Sala } from '../salas/entities/sala.entity.js';
import { Pelicula } from '../peliculas/entities/pelicula.entity.js';
import { CreateFuncioneDto } from './dto/create-funcione.dto.js';
import { UpdateFuncioneDto } from './dto/update-funcione.dto.js';
export declare class FuncionesService {
    private repo;
    private salaRepo;
    private peliculaRepo;
    constructor(repo: Repository<Funcion>, salaRepo: Repository<Sala>, peliculaRepo: Repository<Pelicula>);
    create(dto: CreateFuncioneDto): Promise<Funcion>;
    findAll(): Promise<Funcion[]>;
    findOne(id: number): Promise<Funcion>;
    update(id: number, dto: UpdateFuncioneDto): Promise<Funcion>;
    remove(id: number): Promise<{
        deleted: boolean;
    }>;
}
