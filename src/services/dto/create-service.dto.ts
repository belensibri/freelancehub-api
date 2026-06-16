import { IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateServiceDto {
  @ApiProperty({ example: 'Diseño de logo profesional' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'Diseño' })
  @IsString()
  @IsNotEmpty()
  category: string;

  @ApiProperty({ example: 'Creación de identidad visual corporativa completa' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ example: 150.00 })
  @IsNumber()
  @Min(0)
  @IsNotEmpty()
  price: number;
}