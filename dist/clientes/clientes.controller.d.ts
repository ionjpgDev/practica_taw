import { ClientesService } from './clientes.service.js';
import { CreateClienteDto } from './dto/create-cliente.dto.js';
import { UpdateClienteDto } from './dto/update-cliente.dto.js';
export declare class ClientesController {
    private service;
    constructor(service: ClientesService);
    create(dto: CreateClienteDto): Promise<import("./entities/cliente.entity.js").Cliente>;
    findAll(): Promise<import("./entities/cliente.entity.js").Cliente[]>;
    findOne(id: number): Promise<import("./entities/cliente.entity.js").Cliente>;
    update(id: number, dto: UpdateClienteDto): Promise<import("./entities/cliente.entity.js").Cliente>;
    remove(id: number): Promise<{
        deleted: boolean;
    }>;
}
