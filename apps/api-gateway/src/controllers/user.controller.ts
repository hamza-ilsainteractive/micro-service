import { Body, Controller, Delete, Get, Param, Post, Put, Query, HttpException, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { CreateUserDto } from '../dto/create-user.dto';
import { UserResponseDto } from '../dto/user-response.dto';
import { UserClientService } from '../services/user-client.service';

@ApiTags('users')
@Controller('users')
export class UserController {
  constructor(private readonly userClientService: UserClientService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new user' })
  @ApiResponse({ 
    status: 201, 
    description: 'User created successfully',
    type: UserResponseDto 
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 409, description: 'User already exists' })
  async createUser(@Body() createUserDto: CreateUserDto) {
    try {
      console.log('🚪 [API Gateway] Received POST /users request:', { email: createUserDto.email, name: createUserDto.name, role: createUserDto.role });
      const result = await this.userClientService.createUser(createUserDto);
      console.log('🚪 [API Gateway] User creation completed');
      return result;
    } catch (error) {
      console.error('🚪 [API Gateway] Error creating user:', error);
      
      // Handle microservice exceptions
      if (error.status) {
        throw new HttpException(error.message, error.status);
      }
      
      // Handle other errors
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  @Get()
  @ApiOperation({ summary: 'Get all users or filter by role' })
  @ApiQuery({ name: 'role', required: false, description: 'Filter users by role' })
  @ApiResponse({ 
    status: 200, 
    description: 'Users retrieved successfully',
    type: [UserResponseDto] 
  })
  async getUsers(@Query('role') role?: string) {
    try {
      console.log('🚪 [API Gateway] Received GET /users request, role:', role || 'all');
      const result = await this.userClientService.getUsers(role);
      console.log('🚪 [API Gateway] Users retrieval completed');
      return result;
    } catch (error) {
      console.error('🚪 [API Gateway] Error getting users:', error);
      
      if (error.status) {
        throw new HttpException(error.message, error.status);
      }
      
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get user by ID' })
  @ApiParam({ name: 'id', description: 'User ID' })
  @ApiResponse({ 
    status: 200, 
    description: 'User retrieved successfully',
    type: UserResponseDto 
  })
  @ApiResponse({ status: 404, description: 'User not found' })
  async getUser(@Param('id') userId: string) {
    try {
      console.log('🚪 [API Gateway] Received GET /users/:id request, userId:', userId);
      const result = await this.userClientService.getUser(userId);
      console.log('🚪 [API Gateway] User retrieval completed');
      return result;
    } catch (error) {
      console.error('🚪 [API Gateway] Error getting user:', error);
      
      if (error.status) {
        throw new HttpException(error.message, error.status);
      }
      
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  @Get('email/:email')
  @ApiOperation({ summary: 'Get user by email' })
  @ApiParam({ name: 'email', description: 'User email address' })
  @ApiResponse({ 
    status: 200, 
    description: 'User retrieved successfully',
    type: UserResponseDto 
  })
  @ApiResponse({ status: 404, description: 'User not found' })
  async getUserByEmail(@Param('email') email: string) {
    try {
      console.log('🚪 [API Gateway] Received GET /users/email/:email request, email:', email);
      const result = await this.userClientService.getUserByEmail(email);
      console.log('🚪 [API Gateway] User retrieval by email completed');
      return result;
    } catch (error) {
      console.error('🚪 [API Gateway] Error getting user by email:', error);
      
      if (error.status) {
        throw new HttpException(error.message, error.status);
      }
      
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update user information' })
  @ApiParam({ name: 'id', description: 'User ID' })
  @ApiResponse({ 
    status: 200, 
    description: 'User updated successfully',
    type: UserResponseDto 
  })
  @ApiResponse({ status: 404, description: 'User not found' })
  async updateUser(
    @Param('id') userId: string,
    @Body() updateData: Partial<Omit<CreateUserDto, 'password'>>,
  ) {
    try {
      console.log('🚪 [API Gateway] Received PUT /users/:id request:', { userId, updateData });
      const result = await this.userClientService.updateUser(userId, updateData);
      console.log('🚪 [API Gateway] User update completed');
      return result;
    } catch (error) {
      console.error('🚪 [API Gateway] Error updating user:', error);
      
      if (error.status) {
        throw new HttpException(error.message, error.status);
      }
      
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete user' })
  @ApiParam({ name: 'id', description: 'User ID' })
  @ApiResponse({ 
    status: 200, 
    description: 'User deleted successfully',
    schema: {
      type: 'object',
      properties: {
        message: {
          type: 'string',
          example: 'User deleted successfully'
        }
      }
    }
  })
  @ApiResponse({ status: 404, description: 'User not found' })
  async deleteUser(@Param('id') userId: string) {
    try {
      console.log('🚪 [API Gateway] Received DELETE /users/:id request, userId:', userId);
      const result = await this.userClientService.deleteUser(userId);
      console.log('🚪 [API Gateway] User deletion completed');
      return result;
    } catch (error) {
      console.error('🚪 [API Gateway] Error deleting user:', error);
      
      if (error.status) {
        throw new HttpException(error.message, error.status);
      }
      
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }
}
