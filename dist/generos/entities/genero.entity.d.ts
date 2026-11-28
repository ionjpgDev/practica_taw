import { Pelicula } from '../../peliculas/entities/pelicula.entity.js';
export declare class Genero {
    idGenero: number;
    nombre: string;
    descripcion: string;
    creadoEn: Date;
    actualizadoEn: Date;
    eliminadoEn: Date | null;
    peliculas: Pelicula[];
}
