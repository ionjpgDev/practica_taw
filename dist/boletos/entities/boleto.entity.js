var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Funcion } from '../../funciones/entities/funcione.entity.js';
import { Cliente } from '../../clientes/entities/cliente.entity.js';
let Boleto = class Boleto {
    idBoleto;
    numeroAsiento;
    precioPagado;
    creadoEn;
    actualizadoEn;
    eliminadoEn;
    funcion;
    cliente;
};
__decorate([
    PrimaryGeneratedColumn({ name: 'idBoleto' })
], Boleto.prototype, "idBoleto", void 0);
__decorate([
    Column({ name: 'numeroAsiento', type: 'int' })
], Boleto.prototype, "numeroAsiento", void 0);
__decorate([
    Column({ name: 'precioPagado', type: 'decimal', precision: 10, scale: 2 })
], Boleto.prototype, "precioPagado", void 0);
__decorate([
    CreateDateColumn({ name: 'creadoEn' })
], Boleto.prototype, "creadoEn", void 0);
__decorate([
    UpdateDateColumn({ name: 'actualizadoEn' })
], Boleto.prototype, "actualizadoEn", void 0);
__decorate([
    DeleteDateColumn({ name: 'eliminadoEn', nullable: true })
], Boleto.prototype, "eliminadoEn", void 0);
__decorate([
    ManyToOne(() => Funcion, (funcion) => funcion.boletos, { nullable: false, onDelete: 'RESTRICT' }),
    JoinColumn({ name: 'idFuncion' })
], Boleto.prototype, "funcion", void 0);
__decorate([
    ManyToOne(() => Cliente, (cliente) => cliente.boletos, { nullable: false, onDelete: 'RESTRICT' }),
    JoinColumn({ name: 'idCliente' })
], Boleto.prototype, "cliente", void 0);
Boleto = __decorate([
    Entity('boleto')
], Boleto);
export { Boleto };
//# sourceMappingURL=boleto.entity.js.map