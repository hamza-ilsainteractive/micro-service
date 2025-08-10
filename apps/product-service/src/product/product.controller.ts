import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { CreateProductDto } from './dto/create-product.dto';
import { ProductDto } from './dto/product.dto';
import { ProductService } from './product.service';

@Controller('product')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @MessagePattern('create_product')
  async createProduct(@Payload() createProductDto: CreateProductDto): Promise<ProductDto> {
    console.log('📦 [Product Service] Received create_product request:', createProductDto);
    const result = await this.productService.createProduct(createProductDto);
    console.log('📦 [Product Service] Product created successfully');
    return result;
  }

  @MessagePattern('get_product')
  async getProduct(@Payload() productId: string): Promise<ProductDto> {
    console.log('📦 [Product Service] Received get_product request for ID:', productId);
    const result = await this.productService.getProduct(productId);
    console.log('📦 [Product Service] Product retrieved successfully');
    return result;
  }

  @MessagePattern('get_products')
  async getProducts(@Payload() category?: string): Promise<ProductDto[]> {
    console.log('📦 [Product Service] Received get_products request, category:', category || 'all');
    const result = await this.productService.getProducts(category);
    console.log('📦 [Product Service] Products retrieved successfully');
    return result;
  }

  @MessagePattern('update_product_stock')
  async updateProductStock(@Payload() data: { productId: string; quantity: number }): Promise<ProductDto> {
    console.log('📦 [Product Service] Received update_product_stock request:', data);
    const result = await this.productService.updateProductStock(data.productId, data.quantity);
    console.log('📦 [Product Service] Product stock updated successfully');
    return result;
  }

  @MessagePattern('update_product')
  async updateProduct(@Payload() data: { productId: string; updateData: Partial<CreateProductDto> }): Promise<ProductDto> {
    console.log('📦 [Product Service] Received update_product request:', data);
    const result = await this.productService.updateProduct(data.productId, data.updateData);
    console.log('📦 [Product Service] Product updated successfully');
    return result;
  }
}
