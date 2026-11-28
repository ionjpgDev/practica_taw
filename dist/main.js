import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { apiReference } from '@scalar/nestjs-api-reference';
import { AppModule, ObserveInstrument } from './app.module.js';
async function bootstrap() {
    const app = await NestFactory.create(AppModule, { instrument: ObserveInstrument });
    app.enableCors();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }));
    const config = new DocumentBuilder()
        .setTitle('Sistema de Gestión de Cine')
        .setDescription('API REST de películas, salas, funciones, clientes y boletos')
        .setVersion('1.0')
        .build();
    const document = SwaggerModule.createDocument(app, config);
    app.use('/docs', apiReference({ content: document }));
    await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
//# sourceMappingURL=main.js.map