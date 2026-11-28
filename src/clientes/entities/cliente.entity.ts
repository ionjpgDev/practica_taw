import { Column, CreateDateColumn, DeleteDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Boleto } from '../../boletos/entities/boleto.entity.js';

@Entity('cliente')
export class Cliente {
  @PrimaryGeneratedColumn({ name: 'idCliente' }) idCliente: number;
  @Column({ type: 'varchar', length: 100 }) nombres: string;
  @Column({ type: 'varchar', length: 100 }) paterno: string;
  @Column({ type: 'varchar', length: 100 }) materno: string;
  @Column({ type: 'varchar', length: 150, unique: true }) email: string;
  @CreateDateColumn({ name: 'creadoEn' }) creadoEn: Date;
  @UpdateDateColumn({ name: 'actualizadoEn' }) actualizadoEn: Date;
  @DeleteDateColumn({ name: 'eliminadoEn', nullable: true }) eliminadoEn: Date | null;
  @OneToMany(() => Boleto, (boleto) => boleto.cliente) boletos: Boleto[];
}
