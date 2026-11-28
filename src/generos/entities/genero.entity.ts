import { Column, CreateDateColumn, DeleteDateColumn, Entity, ManyToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Pelicula } from '../../peliculas/entities/pelicula.entity.js';

@Entity('genero')
export class Genero {
  @PrimaryGeneratedColumn({ name: 'idGenero' }) idGenero: number;
  @Column({ type: 'varchar', length: 100 }) nombre: string;
  @Column('text') descripcion: string;
  @CreateDateColumn({ name: 'creadoEn' }) creadoEn: Date;
  @UpdateDateColumn({ name: 'actualizadoEn' }) actualizadoEn: Date;
  @DeleteDateColumn({ name: 'eliminadoEn', nullable: true }) eliminadoEn: Date | null;
  @ManyToMany(() => Pelicula, (pelicula) => pelicula.generos) peliculas: Pelicula[];
}
