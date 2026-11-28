import { Funcion } from '../../funciones/entities/funcione.entity.js';
export declare class Sala {
    idSala: number;
    nombre: string;
    capacidad: number;
    tipo: string;
    creadoEn: Date;
    actualizadoEn: Date;
    eliminadoEn: Date | null;
    funciones: Funcion[];
}
