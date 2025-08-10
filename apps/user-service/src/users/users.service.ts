import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UserDto } from './dto/user.dto';

@Injectable()
export class UsersService {
  private users: UserDto[] = [];

  async createUser(createUserDto: CreateUserDto): Promise<UserDto> {
    const existingUser = this.users.find(u => u.email === createUserDto.email);
    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    const user: UserDto = {
      id: Date.now().toString(),
      email: createUserDto.email,
      name: createUserDto.name,
      role: createUserDto.role,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    this.users.push(user);
    return user;
  }

  async getUser(userId: string): Promise<UserDto> {
    const user = this.users.find(u => u.id === userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async getUserByEmail(email: string): Promise<UserDto> {
    const user = this.users.find(u => u.email === email);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async getUsers(role?: string): Promise<UserDto[]> {
    if (role) {
      return this.users.filter(u => u.role === role);
    }
    return this.users;
  }

  async updateUser(userId: string, updateData: Partial<Omit<CreateUserDto, 'password'>>): Promise<UserDto> {
    const user = this.users.find(u => u.id === userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    
    Object.assign(user, updateData);
    user.updatedAt = new Date();
    return user;
  }

  async deleteUser(userId: string): Promise<{ message: string }> {
    const userIndex = this.users.findIndex(u => u.id === userId);
    if (userIndex === -1) {
      throw new NotFoundException('User not found');
    }
    
    this.users.splice(userIndex, 1);
    return { message: 'User deleted successfully' };
  }
}
