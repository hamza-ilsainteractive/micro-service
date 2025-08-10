import { ApiProperty } from '@nestjs/swagger';

export class ProductResponseDto {
  @ApiProperty({
    description: 'Unique product identifier',
    example: '1703123456789',
  })
  id: string;

  @ApiProperty({
    description: 'Product name',
    example: 'iPhone 15',
  })
  name: string;

  @ApiProperty({
    description: 'Product description',
    example: 'Latest iPhone model with advanced features',
  })
  description: string;

  @ApiProperty({
    description: 'Product price',
    example: 999.99,
  })
  price: number;

  @ApiProperty({
    description: 'Available stock quantity',
    example: 50,
  })
  stock: number;

  @ApiProperty({
    description: 'Product category',
    example: 'electronics',
  })
  category: string;

  @ApiProperty({
    description: 'Product creation timestamp',
    example: '2023-12-21T10:30:00.000Z',
  })
  createdAt: Date;

  @ApiProperty({
    description: 'Product last update timestamp',
    example: '2023-12-21T10:30:00.000Z',
  })
  updatedAt: Date;
}
