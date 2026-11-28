import { SalasService } from './salas.service.js';
import { CreateSalaDto } from './dto/create-sala.dto.js';
import { UpdateSalaDto } from './dto/update-sala.dto.js';
export declare class SalasController {
    private readonly service;
    constructor(service: SalasService);
    create(dto: CreateSalaDto): Promise<import("./entities/sala.entity.js").Sala>;
    findAll(): Promise<import("./entities/sala.entity.js").Sala[]>;
    findOne(id: number): Promise<import("./entities/sala.entity.js").Sala>;
    update(id: number, dto: UpdateSalaDto): Promise<import("./entities/sala.entity.js").Sala>;
    remove(id: number): Promise<{
        deleted: boolean;
    }>;
}
