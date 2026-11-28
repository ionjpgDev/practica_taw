import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Funcion } from '../../funciones/entities/funcione.entity.js';
import { Cliente } from '../../clientes/entities/cliente.entity.js';

@Entity('boleto')
export class Boleto {
  @PrimaryGeneratedColumn({ name: 'idBoleto' }) idBoleto: number;
  @Column({ name: 'numeroAsiento', type: 'int' }) numeroAsiento: number;
  @Column({ name: 'precioPagado', type: 'decimal', precision: 10, scale: 2 }) precioPagado: string;
  @CreateDateColumn({ name: 'creadoEn' }) creadoEn: Date;
  @UpdateDateColumn({ name: 'actualizadoEn' }) actualizadoEn: Date;
  @DeleteDateColumn({ name: 'eliminadoEn', nullable: true }) eliminadoEn: Date | null;
  @ManyToOne(() => Funcion, (funcion) => funcion.boletos, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'idFuncion' }) funcion: Funcion;
  @ManyToOne(() => Cliente, (cliente) => cliente.boletos, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'idCliente' }) cliente: Cliente;
}
