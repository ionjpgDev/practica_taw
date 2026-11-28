import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinTable, ManyToMany, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Genero } from '../../generos/entities/genero.entity.js';
import { Funcion } from '../../funciones/entities/funcione.entity.js';

@Entity('pelicula')
export class Pelicula {
  @PrimaryGeneratedColumn({ name: 'idPelicula' }) idPelicula: number;
  @Column({ type: 'varchar', length: 200 }) titulo: string;
  @Column('text') sinopsis: string;
  @Column({ name: 'duracionMin', type: 'int' }) duracionMin: number;
  @Column({ type: 'varchar', length: 10 }) clasificacion: string;
  @CreateDateColumn({ name: 'creadoEn' }) creadoEn: Date;
  @UpdateDateColumn({ name: 'actualizadoEn' }) actualizadoEn: Date;
  @DeleteDateColumn({ name: 'eliminadoEn', nullable: true }) eliminadoEn: Date | null;
  @ManyToMany(() => Genero, (genero) => genero.peliculas)
  @JoinTable({ name: 'pelicula_genero', joinColumn: { name: 'idPelicula', referencedColumnName: 'idPelicula' }, inverseJoinColumn: { name: 'idGenero', referencedColumnName: 'idGenero' } })
  generos: Genero[];
  @OneToMany(() => Funcion, (funcion) => funcion.pelicula) funciones: Funcion[];
}
