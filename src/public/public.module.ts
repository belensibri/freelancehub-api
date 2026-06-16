import { Module } from '@nestjs/common';
import { ServicesModule } from '../services/service.module';
import { PublicController } from './public.controller';

@Module({
  imports: [ServicesModule],
  controllers: [PublicController],
})
export class PublicModule {}