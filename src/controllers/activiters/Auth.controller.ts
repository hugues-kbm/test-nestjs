import { Controller, Post, Body, Patch } from '@nestjs/common';
import { AuthService } from 'src/services/Auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(
    @Body('username') username: string,
    @Body('email') email: string,
    @Body('password') password: string,
    @Body('role') role: string,
  ) {
    return this.authService.register(username, email, password, role);
  }

  @Post('login')
  async login(
    @Body('email') email: string,
    @Body('password') password: string,
  ) {
    return this.authService.login(email, password);
  }

  @Patch('update-password')
  async updatePassword(
    @Body('id') id: string,
    @Body('newpassword') newpassword: string,
  ) {
    return this.authService.updatePassword(id, newpassword);
  }
}
