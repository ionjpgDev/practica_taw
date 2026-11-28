import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Sala } from '../../salas/entities/sala.entity.js';
import { Pelicula } from '../../peliculas/entities/pelicula.entity.js';
import { Boleto } from '../../boletos/entities/boleto.entity.js';

@Entity('funcion')
export class Funcion {
  @PrimaryGeneratedColumn({ name: 'idFuncion' }) idFuncion: number;
  @Column({ name: 'fechaHora', type: 'timestamp' }) fechaHora: Date;
  @Column({ type: 'decimal', precision: 10, scale: 2 }) precio: string;
  @CreateDateColumn({ name: 'creadoEn' }) creadoEn: Date;
  @UpdateDateColumn({ name: 'actualizadoEn' }) actualizadoEn: Date;
  @DeleteDateColumn({ name: 'eliminadoEn', nullable: true }) eliminadoEn: Date | null;
  @ManyToOne(() => Sala, (sala) => sala.funciones, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'idSala' }) sala: Sala;
  @ManyToOne(() => Pelicula, (pelicula) => pelicula.funciones, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'idPelicula' }) pelicula: Pelicula;
  @OneToMany(() => Boleto, (boleto) => boleto.funcion) boletos: Boleto[];
}
