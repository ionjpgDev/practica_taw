import { BoletosService } from './boletos.service.js';
import { CreateBoletoDto } from './dto/create-boleto.dto.js';
import { UpdateBoletoDto } from './dto/update-boleto.dto.js';
export declare class BoletosController {
    private service;
    constructor(service: BoletosService);
    create(dto: CreateBoletoDto): Promise<import("./entities/boleto.entity.js").Boleto>;
    findAll(): Promise<import("./entities/boleto.entity.js").Boleto[]>;
    findOne(id: number): Promise<import("./entities/boleto.entity.js").Boleto>;
    update(id: number, dto: UpdateBoletoDto): Promise<import("./entities/boleto.entity.js").Boleto>;
    remove(id: number): Promise<{
        deleted: boolean;
    }>;
}
