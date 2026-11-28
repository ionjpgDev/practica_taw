import { Funcion } from '../../funciones/entities/funcione.entity.js';
import { Cliente } from '../../clientes/entities/cliente.entity.js';
export declare class Boleto {
    idBoleto: number;
    numeroAsiento: number;
    precioPagado: string;
    creadoEn: Date;
    actualizadoEn: Date;
    eliminadoEn: Date | null;
    funcion: Funcion;
    cliente: Cliente;
}
