import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrderDto } from './dto/order.dto';
import { OrderService } from './order.service';

@Controller('order')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @MessagePattern('create_order')
  async createOrder(@Payload() createOrderDto: CreateOrderDto): Promise<OrderDto> {
    console.log('🛒 [Order Service] Received create_order request:', createOrderDto);
    const result = await this.orderService.createOrder(createOrderDto);
    console.log('🛒 [Order Service] Order created successfully');
    return result;
  }

  @MessagePattern('get_order')
  async getOrder(@Payload() orderId: string): Promise<OrderDto> {
    console.log('🛒 [Order Service] Received get_order request for ID:', orderId);
    const result = await this.orderService.getOrder(orderId);
    console.log('🛒 [Order Service] Order retrieved successfully');
    return result;
  }

  @MessagePattern('get_orders')
  async getOrders(@Payload() userId?: string): Promise<OrderDto[]> {
    console.log('🛒 [Order Service] Received get_orders request, userId:', userId || 'all');
    const result = await this.orderService.getOrders(userId);
    console.log('🛒 [Order Service] Orders retrieved successfully');
    return result;
  }

  @MessagePattern('update_order_status')
  async updateOrderStatus(@Payload() data: { orderId: string; status: string }): Promise<OrderDto> {
    console.log('🛒 [Order Service] Received update_order_status request:', data);
    const result = await this.orderService.updateOrderStatus(data.orderId, data.status);
    console.log('🛒 [Order Service] Order status updated successfully');
    return result;
  }
}
