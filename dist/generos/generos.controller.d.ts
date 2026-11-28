import { GenerosService } from './generos.service.js';
import { CreateGeneroDto } from './dto/create-genero.dto.js';
import { UpdateGeneroDto } from './dto/update-genero.dto.js';
export declare class GenerosController {
    private service;
    constructor(service: GenerosService);
    create(dto: CreateGeneroDto): Promise<import("./entities/genero.entity.js").Genero>;
    findAll(): Promise<import("./entities/genero.entity.js").Genero[]>;
    findOne(id: number): Promise<import("./entities/genero.entity.js").Genero>;
    update(id: number, dto: UpdateGeneroDto): Promise<import("./entities/genero.entity.js").Genero>;
    remove(id: number): Promise<{
        deleted: boolean;
    }>;
}
