import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { ProductDto } from './dto/product.dto';

@Injectable()
export class ProductService {
  private products: ProductDto[] = [];

  async createProduct(createProductDto: CreateProductDto): Promise<ProductDto> {
    const product: ProductDto = {
      id: Date.now().toString(),
      ...createProductDto,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    this.products.push(product);
    return product;
  }

  async getProduct(productId: string): Promise<ProductDto> {
    const product = this.products.find(p => p.id === productId);
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    return product;
  }

  async getProducts(category?: string): Promise<ProductDto[]> {
    if (category) {
      return this.products.filter(p => p.category === category);
    }
    return this.products;
  }

  async updateProductStock(productId: string, quantity: number): Promise<ProductDto> {
    const product = this.products.find(p => p.id === productId);
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    
    if (product.stock < quantity) {
      throw new BadRequestException('Insufficient stock');
    }
    
    product.stock -= quantity;
    product.updatedAt = new Date();
    return product;
  }

  async updateProduct(productId: string, updateData: Partial<CreateProductDto>): Promise<ProductDto> {
    const product = this.products.find(p => p.id === productId);
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    
    Object.assign(product, updateData);
    product.updatedAt = new Date();
    return product;
  }
}
