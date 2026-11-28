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

API REST para gestionar salas, géneros, películas, funciones, clientes y venta de boletos. Incluye NestJS, TypeORM, PostgreSQL, validaciones con class-validator y documentación interactiva con Scalar.

## Despliegue rápido

Solo necesitas Docker y Docker Compose:

```bash
git clone https://github.com/ionjpgDev/practica_taw.git
cd practica_taw
docker compose up --build -d
```

La aplicación crea automáticamente PostgreSQL, la base de datos `cine`, las tablas y el volumen persistente.

- API: `http://localhost:3000`
- Documentación Scalar: `http://localhost:3000/docs`
- PostgreSQL: `localhost:55432`

Para detener los servicios:

```bash
docker compose down
```

Para detener los servicios y eliminar los datos:

```bash
docker compose down -v
```

## Tecnologías

- NestJS
- TypeScript
- TypeORM
- PostgreSQL
- Docker y Docker Compose
- class-validator
- Scalar y Swagger/OpenAPI

## Requisitos

- Docker
- Docker Compose
- Git

Node.js y npm solo son necesarios para ejecutar el proyecto fuera de Docker.

## Base de datos Docker

Compose configura automáticamente:

- Base de datos: `cine`
- Usuario: `postgres`
- Contraseña: `postgres`
- Puerto externo: `55432`
- Puerto interno: `5432`
- Volumen persistente: `cine_postgres`

Acceso a PostgreSQL:

```bash
docker compose exec postgres psql -U postgres -d cine
```

Los datos se conservan al reiniciar con:

```bash
docker compose down
docker compose up --build -d
```

## Ejecución local opcional

Esta opción solo ejecuta la API fuera de Docker. PostgreSQL seguirá ejecutándose en Docker.

```bash
npm install
cp .env.example .env
docker compose up -d postgres
npm run start:dev
```

Variables necesarias en `.env`:

```dotenv
PORT=3000
DB_HOST=localhost
DB_PORT=55432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=cine
DB_SYNCHRONIZE=true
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

- El asiento debe estar entre `1` y la capacidad de la sala.
- Un asiento no puede venderse dos veces para la misma función.
- Si no se envía `precioPagado`, se usa el precio de la función.
- Las reglas se aplican también al actualizar mediante `PATCH`.
- Los métodos `DELETE` realizan borrado lógico.

## Documentación Scalar

`http://localhost:3000/docs`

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

## Comandos útiles

```bash
docker compose ps
docker compose logs -f api
docker compose logs -f postgres
npm run build
npm test
npm run test:e2e
```

## Autenticación

El proyecto no incluye autenticación JWT, por lo que no existen actualmente los endpoints `/auth/register` ni `/auth/login`.
