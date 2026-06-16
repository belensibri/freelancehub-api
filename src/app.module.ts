import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/user.module';
import { AuthModule } from './auth/auth.module';
import { ServicesModule } from './services/service.module';
import { PublicModule } from './public/public.module';
import { User } from './users/user.entity';
import { Service } from './services/service.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432', 10),
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres',
      database: process.env.DB_NAME || 'freelancehub',
      entities: [User, Service],
      synchronize: true, // Auto-genera tablas al iniciar en desarrollo
    }),
    UsersModule,
    AuthModule,
    ServicesModule,
    PublicModule,
  ],
})
export class AppModule {}