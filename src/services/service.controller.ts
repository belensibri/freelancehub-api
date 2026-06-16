import { Controller, Post, Body, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { ServicesService } from './service.service';
import { CreateServiceDto } from './dto/create-service.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('Services Management')
@ApiBearerAuth()
@Controller('services')
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  @ApiOperation({ summary: 'Publicar un nuevo servicio (Autenticado)' })
  async create(@Body() createServiceDto: CreateServiceDto, @Request() req) {
    // El payload descifrado inyecta las propiedades dentro de req.user
    const providerId = req.user.userId;
    return this.servicesService.create(createServiceDto, providerId);
  }
}