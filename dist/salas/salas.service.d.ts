import { Repository } from 'typeorm';
import { Sala } from './entities/sala.entity.js';
import { CreateSalaDto } from './dto/create-sala.dto.js';
import { UpdateSalaDto } from './dto/update-sala.dto.js';
export declare class SalasService {
    private readonly repo;
    constructor(repo: Repository<Sala>);
    create(dto: CreateSalaDto): Promise<Sala>;
    findAll(): Promise<Sala[]>;
    findOne(id: number): Promise<Sala>;
    update(id: number, dto: UpdateSalaDto): Promise<Sala>;
    remove(id: number): Promise<{
        deleted: boolean;
    }>;
}
