import { Sala } from '../../salas/entities/sala.entity.js';
import { Pelicula } from '../../peliculas/entities/pelicula.entity.js';
import { Boleto } from '../../boletos/entities/boleto.entity.js';
export declare class Funcion {
    idFuncion: number;
    fechaHora: Date;
    precio: string;
    creadoEn: Date;
    actualizadoEn: Date;
    eliminadoEn: Date | null;
    sala: Sala;
    pelicula: Pelicula;
    boletos: Boleto[];
}
