import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Service } from './service.entity';
import { CreateServiceDto } from './dto/create-service.dto';

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(Service)
    private servicesRepository: Repository<Service>,
  ) {}

  async create(dto: CreateServiceDto, providerId: number): Promise<Service> {
    const newService = this.servicesRepository.create({
      ...dto,
      provider: { id: providerId },
    });
    return this.servicesRepository.save(newService);
  }

  async findAllWithProviderName() {
    return this.servicesRepository.find({
      relations: {
        provider: true,
      },
    });
  }
}