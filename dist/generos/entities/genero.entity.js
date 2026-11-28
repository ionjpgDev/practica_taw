var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Column, CreateDateColumn, DeleteDateColumn, Entity, ManyToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Pelicula } from '../../peliculas/entities/pelicula.entity.js';
let Genero = class Genero {
    idGenero;
    nombre;
    descripcion;
    creadoEn;
    actualizadoEn;
    eliminadoEn;
    peliculas;
};
__decorate([
    PrimaryGeneratedColumn({ name: 'idGenero' })
], Genero.prototype, "idGenero", void 0);
__decorate([
    Column({ type: 'varchar', length: 100 })
], Genero.prototype, "nombre", void 0);
__decorate([
    Column('text')
], Genero.prototype, "descripcion", void 0);
__decorate([
    CreateDateColumn({ name: 'creadoEn' })
], Genero.prototype, "creadoEn", void 0);
__decorate([
    UpdateDateColumn({ name: 'actualizadoEn' })
], Genero.prototype, "actualizadoEn", void 0);
__decorate([
    DeleteDateColumn({ name: 'eliminadoEn', nullable: true })
], Genero.prototype, "eliminadoEn", void 0);
__decorate([
    ManyToMany(() => Pelicula, (pelicula) => pelicula.generos)
], Genero.prototype, "peliculas", void 0);
Genero = __decorate([
    Entity('genero')
], Genero);
export { Genero };
//# sourceMappingURL=genero.entity.js.map