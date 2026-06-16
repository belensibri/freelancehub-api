import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Activación global de tuberías de transformación y validación estricta de DTOs
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Inicialización de esquema Swagger interactivo para pruebas
  const config = new DocumentBuilder()
    .setTitle('FreelanceHub API')
    .setDescription('Plataforma de servicios freelance - Examen Parcial ESEN')
    .setVersion('1.0')
    .addBearerAuth() // Añade el candado de autenticación JWT en la UI
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(3000);
  console.log(`Application running on: http://localhost:3000/api`);
}
bootstrap();