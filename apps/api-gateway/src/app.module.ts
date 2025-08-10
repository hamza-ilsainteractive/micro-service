import { Module } from '@nestjs/common';
import { ClientsModule } from '@nestjs/microservices';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MICROSERVICES_CONFIG } from './config/microservices.config';
import { OrderController } from './controllers/order.controller';
import { ProductController } from './controllers/product.controller';
import { UserController } from './controllers/user.controller';
import { OrderClientService } from './services/order-client.service';
import { ProductClientService } from './services/product-client.service';
import { UserClientService } from './services/user-client.service';

@Module({
  imports: [
    ClientsModule.register(MICROSERVICES_CONFIG),
  ],
  controllers: [
    AppController,
    OrderController,
    ProductController,
    UserController,
  ],
  providers: [
    AppService,
    OrderClientService,
    ProductClientService,
    UserClientService,
  ],
})
export class AppModule {}
