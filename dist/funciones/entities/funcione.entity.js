var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Sala } from '../../salas/entities/sala.entity.js';
import { Pelicula } from '../../peliculas/entities/pelicula.entity.js';
import { Boleto } from '../../boletos/entities/boleto.entity.js';
let Funcion = class Funcion {
    idFuncion;
    fechaHora;
    precio;
    creadoEn;
    actualizadoEn;
    eliminadoEn;
    sala;
    pelicula;
    boletos;
};
__decorate([
    PrimaryGeneratedColumn({ name: 'idFuncion' })
], Funcion.prototype, "idFuncion", void 0);
__decorate([
    Column({ name: 'fechaHora', type: 'timestamp' })
], Funcion.prototype, "fechaHora", void 0);
__decorate([
    Column({ type: 'decimal', precision: 10, scale: 2 })
], Funcion.prototype, "precio", void 0);
__decorate([
    CreateDateColumn({ name: 'creadoEn' })
], Funcion.prototype, "creadoEn", void 0);
__decorate([
    UpdateDateColumn({ name: 'actualizadoEn' })
], Funcion.prototype, "actualizadoEn", void 0);
__decorate([
    DeleteDateColumn({ name: 'eliminadoEn', nullable: true })
], Funcion.prototype, "eliminadoEn", void 0);
__decorate([
    ManyToOne(() => Sala, (sala) => sala.funciones, { nullable: false, onDelete: 'RESTRICT' }),
    JoinColumn({ name: 'idSala' })
], Funcion.prototype, "sala", void 0);
__decorate([
    ManyToOne(() => Pelicula, (pelicula) => pelicula.funciones, { nullable: false, onDelete: 'RESTRICT' }),
    JoinColumn({ name: 'idPelicula' })
], Funcion.prototype, "pelicula", void 0);
__decorate([
    OneToMany(() => Boleto, (boleto) => boleto.funcion)
], Funcion.prototype, "boletos", void 0);
Funcion = __decorate([
    Entity('funcion')
], Funcion);
export { Funcion };
//# sourceMappingURL=funcione.entity.js.map