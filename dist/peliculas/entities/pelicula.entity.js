var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinTable, ManyToMany, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Genero } from '../../generos/entities/genero.entity.js';
import { Funcion } from '../../funciones/entities/funcione.entity.js';
let Pelicula = class Pelicula {
    idPelicula;
    titulo;
    sinopsis;
    duracionMin;
    clasificacion;
    creadoEn;
    actualizadoEn;
    eliminadoEn;
    generos;
    funciones;
};
__decorate([
    PrimaryGeneratedColumn({ name: 'idPelicula' })
], Pelicula.prototype, "idPelicula", void 0);
__decorate([
    Column({ type: 'varchar', length: 200 })
], Pelicula.prototype, "titulo", void 0);
__decorate([
    Column('text')
], Pelicula.prototype, "sinopsis", void 0);
__decorate([
    Column({ name: 'duracionMin', type: 'int' })
], Pelicula.prototype, "duracionMin", void 0);
__decorate([
    Column({ type: 'varchar', length: 10 })
], Pelicula.prototype, "clasificacion", void 0);
__decorate([
    CreateDateColumn({ name: 'creadoEn' })
], Pelicula.prototype, "creadoEn", void 0);
__decorate([
    UpdateDateColumn({ name: 'actualizadoEn' })
], Pelicula.prototype, "actualizadoEn", void 0);
__decorate([
    DeleteDateColumn({ name: 'eliminadoEn', nullable: true })
], Pelicula.prototype, "eliminadoEn", void 0);
__decorate([
    ManyToMany(() => Genero, (genero) => genero.peliculas),
    JoinTable({ name: 'pelicula_genero', joinColumn: { name: 'idPelicula', referencedColumnName: 'idPelicula' }, inverseJoinColumn: { name: 'idGenero', referencedColumnName: 'idGenero' } })
], Pelicula.prototype, "generos", void 0);
__decorate([
    OneToMany(() => Funcion, (funcion) => funcion.pelicula)
], Pelicula.prototype, "funciones", void 0);
Pelicula = __decorate([
    Entity('pelicula')
], Pelicula);
export { Pelicula };
//# sourceMappingURL=pelicula.entity.js.map