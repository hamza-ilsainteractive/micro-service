import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { SERVICE_NAMES } from '../config/microservices.config';
import { CreateOrderDto } from '../dto/create-order.dto';

@Injectable()
export class OrderClientService {
  constructor(
    @Inject(SERVICE_NAMES.ORDER_SERVICE) private readonly orderClient: ClientProxy,
  ) {}

  async createOrder(createOrderDto: CreateOrderDto) {
    console.log('📡 [Order Client] Sending create_order message to Order Service');
    const result = await this.orderClient.send('create_order', createOrderDto).toPromise();
    console.log('📡 [Order Client] Received response from Order Service');
    return result;
  }

  async getOrder(orderId: string) {
    console.log('📡 [Order Client] Sending get_order message to Order Service for ID:', orderId);
    const result = await this.orderClient.send('get_order', orderId).toPromise();
    console.log('📡 [Order Client] Received response from Order Service');
    return result;
  }

  async getOrders(userId?: string) {
    console.log('📡 [Order Client] Sending get_orders message to Order Service, userId:', userId || 'all');
    const result = await this.orderClient.send('get_orders', userId).toPromise();
    console.log('📡 [Order Client] Received response from Order Service');
    return result;
  }

  async updateOrderStatus(orderId: string, status: string) {
    console.log('📡 [Order Client] Sending update_order_status message to Order Service:', { orderId, status });
    const result = await this.orderClient.send('update_order_status', { orderId, status }).toPromise();
    console.log('📡 [Order Client] Received response from Order Service');
    return result;
  }
}
