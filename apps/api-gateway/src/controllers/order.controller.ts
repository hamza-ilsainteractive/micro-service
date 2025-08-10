import { Body, Controller, Get, Param, Post, Put, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { CreateOrderDto } from '../dto/create-order.dto';
import { OrderResponseDto } from '../dto/order-response.dto';
import { OrderClientService } from '../services/order-client.service';

@ApiTags('orders')
@Controller('orders')
export class OrderController {
  constructor(private readonly orderClientService: OrderClientService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new order' })
  @ApiResponse({ 
    status: 201, 
    description: 'Order created successfully',
    type: OrderResponseDto 
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async createOrder(@Body() createOrderDto: CreateOrderDto) {
    console.log('🚪 [API Gateway] Received POST /orders request:', createOrderDto);
    const result = await this.orderClientService.createOrder(createOrderDto);
    console.log('🚪 [API Gateway] Order creation completed');
    return result;
  }

  @Get()
  @ApiOperation({ summary: 'Get all orders or filter by user' })
  @ApiQuery({ name: 'userId', required: false, description: 'Filter orders by user ID' })
  @ApiResponse({ 
    status: 200, 
    description: 'Orders retrieved successfully',
    type: [OrderResponseDto] 
  })
  async getOrders(@Query('userId') userId?: string) {
    console.log('🚪 [API Gateway] Received GET /orders request, userId:', userId || 'all');
    const result = await this.orderClientService.getOrders(userId);
    console.log('🚪 [API Gateway] Orders retrieval completed');
    return result;
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get order by ID' })
  @ApiParam({ name: 'id', description: 'Order ID' })
  @ApiResponse({ 
    status: 200, 
    description: 'Order retrieved successfully',
    type: OrderResponseDto 
  })
  @ApiResponse({ status: 404, description: 'Order not found' })
  async getOrder(@Param('id') orderId: string) {
    console.log('🚪 [API Gateway] Received GET /orders/:id request, orderId:', orderId);
    const result = await this.orderClientService.getOrder(orderId);
    console.log('🚪 [API Gateway] Order retrieval completed');
    return result;
  }

  @Put(':id/status')
  @ApiOperation({ summary: 'Update order status' })
  @ApiParam({ name: 'id', description: 'Order ID' })
  @ApiResponse({ 
    status: 200, 
    description: 'Order status updated successfully',
    type: OrderResponseDto 
  })
  @ApiResponse({ status: 404, description: 'Order not found' })
  async updateOrderStatus(
    @Param('id') orderId: string,
    @Body() body: { status: string },
  ) {
    console.log('🚪 [API Gateway] Received PUT /orders/:id/status request:', { orderId, status: body.status });
    const result = await this.orderClientService.updateOrderStatus(orderId, body.status);
    console.log('🚪 [API Gateway] Order status update completed');
    return result;
  }
}
