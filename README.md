<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

# Sistema de Gestión de Cine — NestJS

API REST para gestionar un sistema de cine: salas, géneros, películas, funciones, clientes y venta de boletos. El proyecto utiliza una arquitectura por capas de controlador, servicio y repositorio, e incluye validaciones, borrado lógico y documentación interactiva.

## Tecnologías utilizadas

- NestJS
- TypeScript
- TypeORM
- PostgreSQL
- class-validator
- class-transformer
- Scalar
- Swagger/OpenAPI
- Docker y Docker Compose

## Requisitos previos

- Node.js 24 o compatible
- npm
- PostgreSQL 17 o compatible
- Docker y Docker Compose, opcionalmente
- Git

## Instalación

1. Clona el repositorio:

```bash
git clone <URL_DEL_REPOSITORIO>
cd practica_taw
```

2. Instala las dependencias:

```bash
npm install
```

3. Crea el archivo de variables de entorno:

```bash
cp .env.example .env
```

4. Edita las variables necesarias en `.env`:

```dotenv
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=cine
DB_SYNCHRONIZE=true
```

- `PORT`: puerto en el que se ejecutará la API.
- `DB_HOST`: host de PostgreSQL.
- `DB_PORT`: puerto de PostgreSQL.
- `DB_USERNAME`: usuario de la base de datos.
- `DB_PASSWORD`: contraseña del usuario.
- `DB_DATABASE`: nombre de la base de datos.
- `DB_SYNCHRONIZE`: permite que TypeORM cree o actualice las tablas durante el desarrollo. Usa `false` en producción.

## Configuración de PostgreSQL

Crea una base de datos llamada `cine` desde `psql`:

```sql
CREATE DATABASE cine;
```

Verifica que el usuario indicado en `.env` tenga permisos para crear y modificar tablas. La base de datos puede crearse con este comando si PostgreSQL está instalado localmente:

```bash
psql -U postgres -c "CREATE DATABASE cine;"
```

TypeORM creará automáticamente las tablas al iniciar la aplicación cuando `DB_SYNCHRONIZE=true`.

## Ejecutar sin Docker

```bash
npm run start:dev
```

La API quedará disponible en:

- API: `http://localhost:3000`
- Documentación Scalar: `http://localhost:3000/docs`

## Ejecutar con Docker Compose

```bash
docker compose up --build
```

Los servicios utilizan:

- API: `http://localhost:3000`
- PostgreSQL interno: `postgres:5432`
- PostgreSQL externo del equipo: `localhost:55432`

Para detener los contenedores:

```bash
docker compose down
```

Para eliminar también los datos persistidos:

```bash
docker compose down -v
```

## Endpoints principales

### Salas

- `GET /salas`
- `GET /salas/:id`
- `POST /salas`
- `PATCH /salas/:id`
- `DELETE /salas/:id`

### Géneros

- `GET /generos`
- `GET /generos/:id`
- `POST /generos`
- `PATCH /generos/:id`
- `DELETE /generos/:id`

### Películas

- `GET /peliculas`
- `GET /peliculas/:id`
- `POST /peliculas`
- `PATCH /peliculas/:id`
- `DELETE /peliculas/:id`
- `POST /peliculas/:id/generos`
- `DELETE /peliculas/:id/generos/:idGenero`

### Funciones

- `GET /funciones`
- `GET /funciones/:id`
- `POST /funciones`
- `PATCH /funciones/:id`
- `DELETE /funciones/:id`

### Clientes

- `GET /clientes`
- `GET /clientes/:id`
- `POST /clientes`
- `PATCH /clientes/:id`
- `DELETE /clientes/:id`

### Boletos

- `GET /boletos`
- `GET /boletos/:id`
- `POST /boletos`
- `PATCH /boletos/:id`
- `DELETE /boletos/:id`

## Reglas de venta de boletos

- La función y el cliente deben existir.
- El número de asiento debe estar entre `1` y la capacidad de la sala.
- No se puede vender el mismo asiento dos veces para la misma función.
- Si no se informa `precioPagado`, se utiliza el precio de la función.
- Estas reglas también se aplican al actualizar un boleto mediante `PATCH`.
- Los métodos `DELETE` realizan borrado lógico.

## Documentación Scalar

Abre la documentación interactiva en:

`http://localhost:3000/docs`

Desde Scalar puedes consultar los cuerpos esperados, probar solicitudes y revisar las respuestas de todos los endpoints.

## Estructura del proyecto

```text
src/
├── app.module.ts
├── main.ts
├── salas/
├── generos/
├── peliculas/
├── funciones/
├── clientes/
└── boletos/
```

Cada módulo contiene:

```text
module/
├── dto/
├── entities/
├── module.controller.ts
├── module.service.ts
└── module.module.ts
```

## Comandos útiles

```bash
npm run start:dev
npm run build
npm test
npm run test:e2e
npm run lint
npm run format
```

## Datos de prueba

La base de datos desplegada puede contener datos de ejemplo. Puedes comprobarlos con:

- `GET /salas`
- `GET /generos`
- `GET /peliculas`
- `GET /funciones`
- `GET /clientes`
- `GET /boletos`

No utilices rutas con barras dobles, por ejemplo `//salas/`. Usa una sola barra: `/salas`.

## Autenticación JWT

Este proyecto no incluye autenticación JWT actualmente. Por tanto, no existen endpoints `/auth/register` ni `/auth/login`, y los métodos modificadores no requieren token.
