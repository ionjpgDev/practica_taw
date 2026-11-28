var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Column, CreateDateColumn, DeleteDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Funcion } from '../../funciones/entities/funcione.entity.js';
let Sala = class Sala {
    idSala;
    nombre;
    capacidad;
    tipo;
    creadoEn;
    actualizadoEn;
    eliminadoEn;
    funciones;
};
__decorate([
    PrimaryGeneratedColumn({ name: 'idSala' })
], Sala.prototype, "idSala", void 0);
__decorate([
    Column({ type: 'varchar', length: 100 })
], Sala.prototype, "nombre", void 0);
__decorate([
    Column('int')
], Sala.prototype, "capacidad", void 0);
__decorate([
    Column({ type: 'varchar', length: 10 })
], Sala.prototype, "tipo", void 0);
__decorate([
    CreateDateColumn({ name: 'creadoEn' })
], Sala.prototype, "creadoEn", void 0);
__decorate([
    UpdateDateColumn({ name: 'actualizadoEn' })
], Sala.prototype, "actualizadoEn", void 0);
__decorate([
    DeleteDateColumn({ name: 'eliminadoEn', nullable: true })
], Sala.prototype, "eliminadoEn", void 0);
__decorate([
    OneToMany(() => Funcion, (funcion) => funcion.sala)
], Sala.prototype, "funciones", void 0);
Sala = __decorate([
    Entity('sala')
], Sala);
export { Sala };
//# sourceMappingURL=sala.entity.js.map