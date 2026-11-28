import { Repository } from 'typeorm';
import { Boleto } from './entities/boleto.entity.js';
import { Funcion } from '../funciones/entities/funcione.entity.js';
import { Cliente } from '../clientes/entities/cliente.entity.js';
import { CreateBoletoDto } from './dto/create-boleto.dto.js';
import { UpdateBoletoDto } from './dto/update-boleto.dto.js';
export declare class BoletosService {
    private repo;
    private funcionRepo;
    private clienteRepo;
    constructor(repo: Repository<Boleto>, funcionRepo: Repository<Funcion>, clienteRepo: Repository<Cliente>);
    create(dto: CreateBoletoDto): Promise<Boleto>;
    findAll(): Promise<Boleto[]>;
    findOne(id: number): Promise<Boleto>;
    update(id: number, dto: UpdateBoletoDto): Promise<Boleto>;
    remove(id: number): Promise<{
        deleted: boolean;
    }>;
    private validarAsiento;
}
