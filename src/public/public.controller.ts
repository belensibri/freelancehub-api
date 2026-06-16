import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ServicesService } from '../services/service.service';

@ApiTags('Public Catalog')
@Controller('public')
export class PublicController {
  constructor(private readonly servicesService: ServicesService) {}

  @Get('services')
  @ApiOperation({ summary: 'Ver catálogo público de servicios profesionales disponibles' })
  async getPublicServices() {
    const services = await this.servicesService.findAllWithProviderName();
    
    // Mapeo selectivo de campos: expone los detalles y únicamente el "name" del freelancer
    return services.map(service => ({
      id: service.id,
      title: service.title,
      category: service.category,
      description: service.description,
      price: Number(service.price),
      freelancer: service.provider ? service.provider.name : 'No asignado'
    }));
  }
}