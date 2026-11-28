import { Repository } from 'typeorm';
import { Pelicula } from './entities/pelicula.entity.js';
import { Genero } from '../generos/entities/genero.entity.js';
import { CreatePeliculaDto } from './dto/create-pelicula.dto.js';
import { UpdatePeliculaDto } from './dto/update-pelicula.dto.js';
export declare class PeliculasService {
    private repo;
    private generoRepo;
    constructor(repo: Repository<Pelicula>, generoRepo: Repository<Genero>);
    create(dto: CreatePeliculaDto): Promise<Pelicula>;
    findAll(): Promise<Pelicula[]>;
    findOne(id: number): Promise<Pelicula>;
    update(id: number, dto: UpdatePeliculaDto): Promise<Pelicula>;
    remove(id: number): Promise<{
        deleted: boolean;
    }>;
    asignarGeneros(id: number, idGeneros: number[]): Promise<Pelicula>;
    quitarGenero(idPelicula: number, idGenero: number): Promise<Pelicula>;
    private obtenerGeneros;
}
