import { ApiProperty } from '@nestjs/swagger';

export class OrderResponseDto {
  @ApiProperty({
    description: 'Unique order identifier',
    example: '1703123456789',
  })
  id: string;

  @ApiProperty({
    description: 'User ID who placed the order',
    example: '123',
  })
  userId: string;

  @ApiProperty({
    description: 'Product ID being ordered',
    example: '456',
  })
  productId: string;

  @ApiProperty({
    description: 'Quantity of products ordered',
    example: 2,
  })
  quantity: number;

  @ApiProperty({
    description: 'Total amount for the order',
    example: 1999.98,
  })
  totalAmount: number;

  @ApiProperty({
    description: 'Order status',
    example: 'pending',
    enum: ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'],
  })
  status: string;

  @ApiProperty({
    description: 'Order creation timestamp',
    example: '2023-12-21T10:30:00.000Z',
  })
  createdAt: Date;

  @ApiProperty({
    description: 'Order last update timestamp',
    example: '2023-12-21T10:30:00.000Z',
  })
  updatedAt: Date;
}
