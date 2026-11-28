import { PeliculasService } from './peliculas.service.js';
import { CreatePeliculaDto } from './dto/create-pelicula.dto.js';
import { UpdatePeliculaDto } from './dto/update-pelicula.dto.js';
import { AsignarGenerosDto } from './dto/asignar-generos.dto.js';
export declare class PeliculasController {
    private service;
    constructor(service: PeliculasService);
    create(dto: CreatePeliculaDto): Promise<import("./entities/pelicula.entity.js").Pelicula>;
    findAll(): Promise<import("./entities/pelicula.entity.js").Pelicula[]>;
    findOne(id: number): Promise<import("./entities/pelicula.entity.js").Pelicula>;
    update(id: number, dto: UpdatePeliculaDto): Promise<import("./entities/pelicula.entity.js").Pelicula>;
    remove(id: number): Promise<{
        deleted: boolean;
    }>;
    asignar(id: number, dto: AsignarGenerosDto): Promise<import("./entities/pelicula.entity.js").Pelicula>;
    quitar(id: number, idGenero: number): Promise<import("./entities/pelicula.entity.js").Pelicula>;
}
