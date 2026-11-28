import { FuncionesService } from './funciones.service.js';
import { CreateFuncioneDto } from './dto/create-funcione.dto.js';
import { UpdateFuncioneDto } from './dto/update-funcione.dto.js';
export declare class FuncionesController {
    private service;
    constructor(service: FuncionesService);
    create(dto: CreateFuncioneDto): Promise<import("./entities/funcione.entity.js").Funcion>;
    findAll(): Promise<import("./entities/funcione.entity.js").Funcion[]>;
    findOne(id: number): Promise<import("./entities/funcione.entity.js").Funcion>;
    update(id: number, dto: UpdateFuncioneDto): Promise<import("./entities/funcione.entity.js").Funcion>;
    remove(id: number): Promise<{
        deleted: boolean;
    }>;
}
