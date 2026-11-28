import { Genero } from '../../generos/entities/genero.entity.js';
import { Funcion } from '../../funciones/entities/funcione.entity.js';
export declare class Pelicula {
    idPelicula: number;
    titulo: string;
    sinopsis: string;
    duracionMin: number;
    clasificacion: string;
    creadoEn: Date;
    actualizadoEn: Date;
    eliminadoEn: Date | null;
    generos: Genero[];
    funciones: Funcion[];
}
