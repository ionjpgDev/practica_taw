var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FuncionesService } from './funciones.service.js';
import { FuncionesController } from './funciones.controller.js';
import { Funcion } from './entities/funcione.entity.js';
import { Sala } from '../salas/entities/sala.entity.js';
import { Pelicula } from '../peliculas/entities/pelicula.entity.js';
let FuncionesModule = class FuncionesModule {
};
FuncionesModule = __decorate([
    Module({
        imports: [TypeOrmModule.forFeature([Funcion, Sala, Pelicula])],
        controllers: [FuncionesController],
        providers: [FuncionesService],
        exports: [FuncionesService],
    })
], FuncionesModule);
export { FuncionesModule };
//# sourceMappingURL=funciones.module.js.map