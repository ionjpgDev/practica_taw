var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Column, CreateDateColumn, DeleteDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Boleto } from '../../boletos/entities/boleto.entity.js';
let Cliente = class Cliente {
    idCliente;
    nombres;
    paterno;
    materno;
    email;
    creadoEn;
    actualizadoEn;
    eliminadoEn;
    boletos;
};
__decorate([
    PrimaryGeneratedColumn({ name: 'idCliente' })
], Cliente.prototype, "idCliente", void 0);
__decorate([
    Column({ type: 'varchar', length: 100 })
], Cliente.prototype, "nombres", void 0);
__decorate([
    Column({ type: 'varchar', length: 100 })
], Cliente.prototype, "paterno", void 0);
__decorate([
    Column({ type: 'varchar', length: 100 })
], Cliente.prototype, "materno", void 0);
__decorate([
    Column({ type: 'varchar', length: 150, unique: true })
], Cliente.prototype, "email", void 0);
__decorate([
    CreateDateColumn({ name: 'creadoEn' })
], Cliente.prototype, "creadoEn", void 0);
__decorate([
    UpdateDateColumn({ name: 'actualizadoEn' })
], Cliente.prototype, "actualizadoEn", void 0);
__decorate([
    DeleteDateColumn({ name: 'eliminadoEn', nullable: true })
], Cliente.prototype, "eliminadoEn", void 0);
__decorate([
    OneToMany(() => Boleto, (boleto) => boleto.cliente)
], Cliente.prototype, "boletos", void 0);
Cliente = __decorate([
    Entity('cliente')
], Cliente);
export { Cliente };
//# sourceMappingURL=cliente.entity.js.map