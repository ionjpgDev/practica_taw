# Práctica TAW-251: Sistema de Gestión de Cine

## 1. Resumen

Este documento presenta el diseño, desarrollo e implementación de una API REST denominada **Sistema de Gestión de Cine**. La aplicación permite administrar salas, géneros, películas, funciones, clientes y boletos. Fue desarrollada con NestJS, TypeORM y PostgreSQL, siguiendo una arquitectura modular y el patrón de diseño por capas.

El sistema contempla el borrado lógico de registros, la validación de datos de entrada, las relaciones entre entidades y las reglas de negocio necesarias para controlar la venta de boletos.

## 2. Objetivos

### 2.1. Objetivo general

Desarrollar una API REST que permita gestionar los recursos principales de un cine y mantener la integridad de la información relacionada con funciones y ventas de boletos.

### 2.2. Objetivos específicos

- Implementar una arquitectura modular con NestJS.
- Configurar PostgreSQL mediante TypeORM.
- Definir las relaciones entre salas, películas, géneros, funciones, clientes y boletos.
- Validar las solicitudes mediante DTO y `class-validator`.
- Implementar borrado lógico en todas las entidades.
- Controlar la venta de boletos según la capacidad de las salas y la ocupación de los asientos.
- Documentar los endpoints mediante Scalar y OpenAPI.
- Facilitar el despliegue mediante Docker Compose.

## 3. Alcance

El sistema permite realizar las operaciones CRUD sobre las siguientes entidades:

- Salas.
- Géneros.
- Películas.
- Funciones.
- Clientes.
- Boletos.

También permite asignar y quitar géneros de una película. Las operaciones `DELETE` no eliminan físicamente los registros, sino que registran la fecha de eliminación mediante borrado lógico.

## 4. Tecnologías utilizadas

- **NestJS:** framework backend basado en TypeScript.
- **TypeScript:** lenguaje utilizado para definir tipos y mejorar la mantenibilidad del código.
- **TypeORM:** ORM utilizado para relacionar las clases con las tablas de PostgreSQL.
- **PostgreSQL:** sistema gestor de base de datos relacional.
- **Docker y Docker Compose:** para desplegar la API y la base de datos.
- **class-validator:** para validar los datos recibidos en los cuerpos de las solicitudes.
- **Scalar:** para mostrar la documentación interactiva de la API.
- **Swagger/OpenAPI:** para describir formalmente los endpoints.
- **Vitest:** para ejecutar las pruebas automatizadas.

## 5. Arquitectura del sistema

La aplicación sigue una arquitectura por capas:

```text
Cliente HTTP
    ↓
Controller
    ↓
Service
    ↓
Repository / TypeORM
    ↓
PostgreSQL
```

### 5.1. Controller

Los controladores reciben las solicitudes HTTP, procesan los parámetros de ruta y el cuerpo de cada petición, y delegan la operación al servicio correspondiente.

### 5.2. Service

Los servicios contienen la lógica de negocio. Por ejemplo, verifican la existencia de entidades relacionadas y aplican las reglas de venta de boletos.

### 5.3. Repository

Los repositorios son proporcionados por TypeORM y permiten ejecutar operaciones sobre la base de datos sin escribir consultas SQL directas en los controladores.

## 6. Modelo de datos

### 6.1. Entidades

#### Sala

Atributos principales:

- `idSala`.
- `nombre`.
- `capacidad`.
- `tipo`, con valores `2D`, `3D` o `IMAX`.
- Campos de auditoría: `creadoEn`, `actualizadoEn` y `eliminadoEn`.

#### Género

Atributos principales:

- `idGenero`.
- `nombre`.
- `descripcion`.
- Campos de auditoría.

#### Película

Atributos principales:

- `idPelicula`.
- `titulo`.
- `sinopsis`.
- `duracionMin`.
- `clasificacion`, con valores `ATP`, `+13` o `+18`.
- Campos de auditoría.

#### Función

Atributos principales:

- `idFuncion`.
- `fechaHora`.
- `precio`.
- Relaciones con sala y película.
- Campos de auditoría.

#### Cliente

Atributos principales:

- `idCliente`.
- `nombres`.
- `paterno`.
- `materno`.
- `email`.
- Campos de auditoría.

#### Boleto

Atributos principales:

- `idBoleto`.
- `numeroAsiento`.
- `precioPagado`.
- Relaciones con función y cliente.
- Campos de auditoría.

## 7. Relaciones implementadas

### 7.1. Sala–Función

Una sala puede tener varias funciones, mientras que una función pertenece a una única sala. Esta relación se implementa mediante `@OneToMany` y `@ManyToOne`.

### 7.2. Película–Función

Una película puede proyectarse en varias funciones, pero cada función presenta una única película. Esta relación se implementa mediante `@OneToMany` y `@ManyToOne`.

### 7.3. Película–Género

Una película puede tener varios géneros y un género puede relacionarse con varias películas. Esta relación muchos a muchos se implementa mediante `@ManyToMany` y `@JoinTable`. TypeORM genera automáticamente la tabla intermedia `pelicula_genero`.

### 7.4. Función–Cliente–Boleto

Una función puede vender boletos a varios clientes y un cliente puede adquirir boletos para varias funciones. Esta relación muchos a muchos se implementa manualmente mediante la entidad `Boleto`, que utiliza dos relaciones `@ManyToOne` y almacena el número de asiento y el precio pagado.

## 8. Validaciones

Los datos de entrada se reciben mediante DTO separados para crear y actualizar entidades.

Los DTO de actualización utilizan `PartialType` para permitir modificaciones parciales sin repetir todas las propiedades. Los identificadores recibidos en la URL se validan mediante `ParseIntPipe`.

Los principales validadores utilizados son:

- `@IsString`.
- `@IsInt`.
- `@IsNumber`.
- `@IsEmail`.
- `@IsDateString`.
- `@IsIn`.
- `@IsArray`.
- `@IsOptional`.

## 9. Reglas de negocio

### 9.1. Asiento ocupado

No se puede vender el mismo asiento dos veces para una misma función. Cuando el asiento ya está ocupado, la API devuelve `400 Bad Request` con un mensaje descriptivo.

### 9.2. Capacidad de la sala

El número de asiento debe estar entre `1` y la capacidad de la sala asociada a la función. Si el valor está fuera de ese intervalo, la API devuelve `400 Bad Request`.

### 9.3. Precio predeterminado

Cuando no se envía `precioPagado` al vender un boleto, el sistema utiliza el precio configurado en la función.

### 9.4. Actualización de boletos

Las reglas de ocupación y capacidad también se aplican al modificar un boleto mediante `PATCH`.

### 9.5. Existencia de recursos

Si una entidad o una llave foránea no existe, el sistema devuelve `404 Not Found` con un mensaje que identifica el recurso solicitado.

## 10. Borrado lógico

Todas las entidades utilizan los decoradores:

- `@CreateDateColumn`.
- `@UpdateDateColumn`.
- `@DeleteDateColumn`.

Las operaciones `DELETE` utilizan `softDelete()`. Los registros no se eliminan físicamente y pueden mantenerse para auditoría o análisis histórico.

## 11. Endpoints principales

### 11.1. Salas

- `GET /salas`.
- `GET /salas/:id`.
- `POST /salas`.
- `PATCH /salas/:id`.
- `DELETE /salas/:id`.

### 11.2. Géneros

- `GET /generos`.
- `GET /generos/:id`.
- `POST /generos`.
- `PATCH /generos/:id`.
- `DELETE /generos/:id`.

### 11.3. Películas

- `GET /peliculas`.
- `GET /peliculas/:id`.
- `POST /peliculas`.
- `PATCH /peliculas/:id`.
- `DELETE /peliculas/:id`.
- `POST /peliculas/:id/generos`.
- `DELETE /peliculas/:id/generos/:idGenero`.

### 11.4. Funciones

- `GET /funciones`.
- `GET /funciones/:id`.
- `POST /funciones`.
- `PATCH /funciones/:id`.
- `DELETE /funciones/:id`.

### 11.5. Clientes

- `GET /clientes`.
- `GET /clientes/:id`.
- `POST /clientes`.
- `PATCH /clientes/:id`.
- `DELETE /clientes/:id`.

### 11.6. Boletos

- `GET /boletos`.
- `GET /boletos/:id`.
- `POST /boletos`.
- `PATCH /boletos/:id`.
- `DELETE /boletos/:id`.

## 12. Documentación

La documentación de la API fue implementada con Swagger/OpenAPI y se presenta mediante Scalar. Los endpoints se agrupan con `@ApiTags`, y los DTO incluyen metadatos de propiedades para facilitar su consulta.

La documentación está disponible en:

`http://localhost:3000/docs`

## 13. Despliegue con Docker

El proyecto utiliza Docker Compose para ejecutar PostgreSQL y la API sin requerir una instalación local manual de PostgreSQL.

Para construir y ejecutar los servicios:

```bash
docker compose up --build -d
```

Servicios desplegados:

- API: `http://localhost:3000`.
- Scalar: `http://localhost:3000/docs`.
- PostgreSQL externo: `localhost:55432`.
- PostgreSQL interno: `postgres:5432`.

Docker utiliza un volumen persistente denominado `cine_postgres`, lo que permite conservar la información entre reinicios de los contenedores.

Para detener el despliegue:

```bash
docker compose down
```

Para eliminar los contenedores y los datos almacenados:

```bash
docker compose down -v
```

## 14. Ejecución local

Para ejecutar la API fuera de Docker:

```bash
npm install
cp .env.example .env
docker compose up -d postgres
npm run start:dev
```

Las variables principales del archivo `.env` son:

```dotenv
PORT=3000
DB_HOST=localhost
DB_PORT=55432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=cine
DB_SYNCHRONIZE=true
```

## 15. Pruebas realizadas

Se ejecutaron las siguientes verificaciones:

- Compilación del proyecto con `npm run build`.
- Ejecución de pruebas unitarias con `npm test`.
- Construcción de la imagen Docker.
- Levantamiento de PostgreSQL y la API mediante Docker Compose.
- Consulta de los endpoints principales mediante solicitudes HTTP.
- Verificación de respuestas relacionadas en películas, funciones y clientes.
- Verificación de la disponibilidad de Scalar.

## 16. Datos de prueba

La base de datos puede contener registros de ejemplo para facilitar las pruebas. Los recursos disponibles pueden consultarse mediante las rutas:

- `/salas`.
- `/generos`.
- `/peliculas`.
- `/funciones`.
- `/clientes`.
- `/boletos`.

## 17. Instalación desde Git

```bash
git clone https://github.com/ionjpgDev/practica_taw.git
cd practica_taw
npm install
cp .env.example .env
docker compose up --build -d
```

## 18. Seguridad y mantenimiento

- No subir el archivo `.env` al repositorio.
- Mantener las credenciales fuera del control de versiones.
- En producción, establecer `DB_SYNCHRONIZE=false` y utilizar migraciones.
- Cambiar las credenciales predeterminadas de PostgreSQL antes de publicar el sistema.
- Implementar HTTPS y autenticación en un entorno público.

## 19. Extensión opcional: autenticación JWT

La práctica contempla la posibilidad de implementar autenticación JWT como funcionalidad adicional. Esta extensión no está incluida en la versión actual.

Una implementación futura debería:

- Crear una entidad de usuario.
- Registrar y cifrar contraseñas.
- Permitir el inicio de sesión.
- Emitir un token JWT.
- Crear un guard para proteger operaciones `POST`, `PATCH` y `DELETE`.
- Mantener los métodos `GET` como públicos.
- Configurar autenticación Bearer en Scalar.

## 20. Conclusiones

El proyecto implementa una API REST completa para administrar los recursos principales de un cine. Las relaciones entre entidades fueron configuradas mediante los decoradores de TypeORM, y la operación de venta de boletos incluye controles necesarios para evitar errores de capacidad y duplicidad de asientos.

El uso de Docker Compose simplifica el despliegue, ya que configura automáticamente PostgreSQL y crea un entorno reproducible. Scalar facilita la consulta y prueba de los endpoints, mientras que las validaciones y excepciones permiten identificar datos incorrectos o recursos inexistentes de forma clara.

## 21. Referencias técnicas

- NestJS Documentation: `https://docs.nestjs.com`
- TypeORM Documentation: `https://typeorm.io`
- PostgreSQL Documentation: `https://www.postgresql.org/docs`
- Docker Documentation: `https://docs.docker.com`
- Scalar Documentation: `https://guides.scalar.com`
