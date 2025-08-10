import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { SERVICE_NAMES } from '../config/microservices.config';
import { CreateProductDto } from '../dto/create-product.dto';

@Injectable()
export class ProductClientService {
  constructor(
    @Inject(SERVICE_NAMES.PRODUCT_SERVICE) private readonly productClient: ClientProxy,
  ) {}

  async createProduct(createProductDto: CreateProductDto) {
    console.log('📡 [Product Client] Sending create_product message to Product Service');
    const result = await this.productClient.send('create_product', createProductDto).toPromise();
    console.log('📡 [Product Client] Received response from Product Service');
    return result;
  }

  async getProduct(productId: string) {
    console.log('📡 [Product Client] Sending get_product message to Product Service for ID:', productId);
    const result = await this.productClient.send('get_product', productId).toPromise();
    console.log('📡 [Product Client] Received response from Product Service');
    return result;
  }

  async getProducts(category?: string) {
    console.log('📡 [Product Client] Sending get_products message to Product Service, category:', category || 'all');
    const result = await this.productClient.send('get_products', category).toPromise();
    console.log('📡 [Product Client] Received response from Product Service');
    return result;
  }

  async updateProductStock(productId: string, quantity: number) {
    console.log('📡 [Product Client] Sending update_product_stock message to Product Service:', { productId, quantity });
    const result = await this.productClient.send('update_product_stock', { productId, quantity }).toPromise();
    console.log('📡 [Product Client] Received response from Product Service');
    return result;
  }

  async updateProduct(productId: string, updateData: Partial<CreateProductDto>) {
    console.log('📡 [Product Client] Sending update_product message to Product Service:', { productId, updateData });
    const result = await this.productClient.send('update_product', { productId, updateData }).toPromise();
    console.log('📡 [Product Client] Received response from Product Service');
    return result;
  }
}
