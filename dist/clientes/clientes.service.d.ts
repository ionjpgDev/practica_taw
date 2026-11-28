import { Repository } from 'typeorm';
import { Cliente } from './entities/cliente.entity.js';
import { CreateClienteDto } from './dto/create-cliente.dto.js';
import { UpdateClienteDto } from './dto/update-cliente.dto.js';
export declare class ClientesService {
    private repo;
    constructor(repo: Repository<Cliente>);
    create(dto: CreateClienteDto): Promise<Cliente>;
    findAll(): Promise<Cliente[]>;
    findOne(id: number): Promise<Cliente>;
    update(id: number, dto: UpdateClienteDto): Promise<Cliente>;
    remove(id: number): Promise<{
        deleted: boolean;
    }>;
}
