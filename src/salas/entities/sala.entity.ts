import { Column, CreateDateColumn, DeleteDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Funcion } from '../../funciones/entities/funcione.entity.js';

@Entity('sala')
export class Sala {
  @PrimaryGeneratedColumn({ name: 'idSala' }) idSala: number;
  @Column({ type: 'varchar', length: 100 }) nombre: string;
  @Column('int') capacidad: number;
  @Column({ type: 'varchar', length: 10 }) tipo: string;
  @CreateDateColumn({ name: 'creadoEn' }) creadoEn: Date;
  @UpdateDateColumn({ name: 'actualizadoEn' }) actualizadoEn: Date;
  @DeleteDateColumn({ name: 'eliminadoEn', nullable: true }) eliminadoEn: Date | null;
  @OneToMany(() => Funcion, (funcion) => funcion.sala) funciones: Funcion[];
}
