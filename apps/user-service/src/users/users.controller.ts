import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { CreateUserDto } from './dto/create-user.dto';
import { UserDto } from './dto/user.dto';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @MessagePattern('create_user')
  async createUser(@Payload() createUserDto: CreateUserDto): Promise<UserDto> {
    console.log('👤 [User Service] Received create_user request:', { email: createUserDto.email, name: createUserDto.name, role: createUserDto.role });
    const result = await this.usersService.createUser(createUserDto);
    console.log('👤 [User Service] User created successfully');
    return result;
  }

  @MessagePattern('get_user')
  async getUser(@Payload() userId: string): Promise<UserDto> {
    console.log('👤 [User Service] Received get_user request for ID:', userId);
    const result = await this.usersService.getUser(userId);
    console.log('👤 [User Service] User retrieved successfully');
    return result;
  }

  @MessagePattern('get_user_by_email')
  async getUserByEmail(@Payload() email: string): Promise<UserDto> {
    console.log('👤 [User Service] Received get_user_by_email request for:', email);
    const result = await this.usersService.getUserByEmail(email);
    console.log('👤 [User Service] User retrieved by email successfully');
    return result;
  }

  @MessagePattern('get_users')
  async getUsers(@Payload() role?: string): Promise<UserDto[]> {
    console.log('👤 [User Service] Received get_users request, role:', role || 'all');
    const result = await this.usersService.getUsers(role);
    console.log('👤 [User Service] Users retrieved successfully');
    return result;
  }

  @MessagePattern('update_user')
  async updateUser(@Payload() data: { userId: string; updateData: Partial<Omit<CreateUserDto, 'password'>> }): Promise<UserDto> {
    console.log('👤 [User Service] Received update_user request:', { userId: data.userId, updateData: data.updateData });
    const result = await this.usersService.updateUser(data.userId, data.updateData);
    console.log('👤 [User Service] User updated successfully');
    return result;
  }

  @MessagePattern('delete_user')
  async deleteUser(@Payload() userId: string): Promise<{ message: string }> {
    console.log('👤 [User Service] Received delete_user request for ID:', userId);
    const result = await this.usersService.deleteUser(userId);
    console.log('👤 [User Service] User deleted successfully');
    return result;
  }
}
