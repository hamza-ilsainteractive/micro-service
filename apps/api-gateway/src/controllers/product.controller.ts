import { Body, Controller, Get, Param, Post, Put, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { CreateProductDto } from '../dto/create-product.dto';
import { ProductResponseDto } from '../dto/product-response.dto';
import { ProductClientService } from '../services/product-client.service';

@ApiTags('products')
@Controller('products')
export class ProductController {
  constructor(private readonly productClientService: ProductClientService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new product' })
  @ApiResponse({ 
    status: 201, 
    description: 'Product created successfully',
    type: ProductResponseDto 
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async createProduct(@Body() createProductDto: CreateProductDto) {
    console.log('🚪 [API Gateway] Received POST /products request:', createProductDto);
    const result = await this.productClientService.createProduct(createProductDto);
    console.log('🚪 [API Gateway] Product creation completed');
    return result;
  }

  @Get()
  @ApiOperation({ summary: 'Get all products or filter by category' })
  @ApiQuery({ name: 'category', required: false, description: 'Filter products by category' })
  @ApiResponse({ 
    status: 200, 
    description: 'Products retrieved successfully',
    type: [ProductResponseDto] 
  })
  async getProducts(@Query('category') category?: string) {
    console.log('🚪 [API Gateway] Received GET /products request, category:', category || 'all');
    const result = await this.productClientService.getProducts(category);
    console.log('🚪 [API Gateway] Products retrieval completed');
    return result;
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get product by ID' })
  @ApiParam({ name: 'id', description: 'Product ID' })
  @ApiResponse({ 
    status: 200, 
    description: 'Product retrieved successfully',
    type: ProductResponseDto 
  })
  @ApiResponse({ status: 404, description: 'Product not found' })
  async getProduct(@Param('id') productId: string) {
    console.log('🚪 [API Gateway] Received GET /products/:id request, productId:', productId);
    const result = await this.productClientService.getProduct(productId);
    console.log('🚪 [API Gateway] Product retrieval completed');
    return result;
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update product information' })
  @ApiParam({ name: 'id', description: 'Product ID' })
  @ApiResponse({ 
    status: 200, 
    description: 'Product updated successfully',
    type: ProductResponseDto 
  })
  @ApiResponse({ status: 404, description: 'Product not found' })
  async updateProduct(
    @Param('id') productId: string,
    @Body() updateData: Partial<CreateProductDto>,
  ) {
    console.log('🚪 [API Gateway] Received PUT /products/:id request:', { productId, updateData });
    const result = await this.productClientService.updateProduct(productId, updateData);
    console.log('🚪 [API Gateway] Product update completed');
    return result;
  }

  @Put(':id/stock')
  @ApiOperation({ summary: 'Update product stock' })
  @ApiParam({ name: 'id', description: 'Product ID' })
  @ApiResponse({ 
    status: 200, 
    description: 'Product stock updated successfully',
    type: ProductResponseDto 
  })
  @ApiResponse({ status: 404, description: 'Product not found' })
  @ApiResponse({ status: 400, description: 'Insufficient stock' })
  async updateProductStock(
    @Param('id') productId: string,
    @Body() body: { quantity: number },
  ) {
    console.log('🚪 [API Gateway] Received PUT /products/:id/stock request:', { productId, quantity: body.quantity });
    const result = await this.productClientService.updateProductStock(productId, body.quantity);
    console.log('🚪 [API Gateway] Product stock update completed');
    return result;
  }
}
