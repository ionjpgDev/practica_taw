import { Boleto } from '../../boletos/entities/boleto.entity.js';
export declare class Cliente {
    idCliente: number;
    nombres: string;
    paterno: string;
    materno: string;
    email: string;
    creadoEn: Date;
    actualizadoEn: Date;
    eliminadoEn: Date | null;
    boletos: Boleto[];
}
