import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { SERVICE_NAMES } from '../config/microservices.config';
import { CreateUserDto } from '../dto/create-user.dto';

@Injectable()
export class UserClientService {
  constructor(
    @Inject(SERVICE_NAMES.USER_SERVICE) private readonly userClient: ClientProxy,
  ) {}

  async createUser(createUserDto: CreateUserDto) {
    try {
      console.log('📡 [User Client] Sending create_user message to User Service');
      const result = await this.userClient.send('create_user', createUserDto).toPromise();
      console.log('📡 [User Client] Received response from User Service:', result);
      return result;
    } catch (error) {
      console.error('📡 [User Client] Error in create_user:', error);
      throw error;
    }
  }

  async getUser(userId: string) {
    try {
      console.log('📡 [User Client] Sending get_user message to User Service for ID:', userId);
      const result = await this.userClient.send('get_user', userId).toPromise();
      console.log('📡 [User Client] Received response from User Service');
      return result;
    } catch (error) {
      console.error('📡 [User Client] Error in get_user:', error);
      throw error;
    }
  }

  async getUserByEmail(email: string) {
    try {
      console.log('📡 [User Client] Sending get_user_by_email message to User Service for:', email);
      const result = await this.userClient.send('get_user_by_email', email).toPromise();
      console.log('📡 [User Client] Received response from User Service');
      return result;
    } catch (error) {
      console.error('📡 [User Client] Error in get_user_by_email:', error);
      throw error;
    }
  }

  async getUsers(role?: string) {
    try {
      console.log('📡 [User Client] Sending get_users message to User Service, role:', role || 'all');
      const result = await this.userClient.send('get_users', role).toPromise();
      console.log('📡 [User Client] Received response from User Service');
      return result;
    } catch (error) {
      console.error('📡 [User Client] Error in get_users:', error);
      throw error;
    }
  }

  async updateUser(userId: string, updateData: Partial<Omit<CreateUserDto, 'password'>>) {
    try {
      console.log('📡 [User Client] Sending update_user message to User Service:', { userId, updateData });
      const result = await this.userClient.send('update_user', { userId, updateData }).toPromise();
      console.log('📡 [User Client] Received response from User Service');
      return result;
    } catch (error) {
      console.error('📡 [User Client] Error in update_user:', error);
      throw error;
    }
  }

  async deleteUser(userId: string) {
    try {
      console.log('📡 [User Client] Sending delete_user message to User Service for ID:', userId);
      const result = await this.userClient.send('delete_user', userId).toPromise();
      console.log('📡 [User Client] Received response from User Service');
      return result;
    } catch (error) {
      console.error('📡 [User Client] Error in delete_user:', error);
      throw error;
    }
  }
}
