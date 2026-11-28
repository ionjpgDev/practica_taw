var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PeliculasService } from './peliculas.service.js';
import { PeliculasController } from './peliculas.controller.js';
import { Pelicula } from './entities/pelicula.entity.js';
import { Genero } from '../generos/entities/genero.entity.js';
let PeliculasModule = class PeliculasModule {
};
PeliculasModule = __decorate([
    Module({
        imports: [TypeOrmModule.forFeature([Pelicula, Genero])],
        controllers: [PeliculasController],
        providers: [PeliculasService],
        exports: [PeliculasService],
    })
], PeliculasModule);
export { PeliculasModule };
//# sourceMappingURL=peliculas.module.js.map