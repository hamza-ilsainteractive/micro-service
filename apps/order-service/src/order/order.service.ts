import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrderDto } from './dto/order.dto';

@Injectable()
export class OrderService {
  private orders: OrderDto[] = [];

  async createOrder(createOrderDto: CreateOrderDto): Promise<OrderDto> {
    const order: OrderDto = {
      id: Date.now().toString(),
      ...createOrderDto,
      status: 'pending',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    this.orders.push(order);
    return order;
  }

  async getOrder(orderId: string): Promise<OrderDto> {
    const order = this.orders.find(o => o.id === orderId);
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    return order;
  }

  async getOrders(userId?: string): Promise<OrderDto[]> {
    if (userId) {
      return this.orders.filter(o => o.userId === userId);
    }
    return this.orders;
  }

  async updateOrderStatus(orderId: string, status: string): Promise<OrderDto> {
    const order = this.orders.find(o => o.id === orderId);
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    
    order.status = status;
    order.updatedAt = new Date();
    return order;
  }
}
