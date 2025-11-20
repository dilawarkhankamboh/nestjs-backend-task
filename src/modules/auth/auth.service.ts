// src/modules/auth/auth.service.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/user.service';
import { User } from '../users/entities/user.entity';
import { JwtPayload } from '../../interfaces/jwt-payload.interface';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  // Validate user credentials
  async validateUser(
    email: string,
    password: string,
  ): Promise<Omit<User, 'password'> | null> {
    const user = await this.usersService.findOneByEmail(email);
    if (!user) return null;

    const isMatch: boolean = await bcrypt.compare(password, user.password);
    if (!isMatch) return null;

    const { password: _, ...result } = user;
    return result;
  }

  // Login user (generate JWT)
  async login(user: Omit<User, 'password'>) {
    const payload: JwtPayload = { email: user.email, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  // Signup new user
  async signup(userData: Partial<User>): Promise<Omit<User, 'password'>> {
    if (!userData.password)
      throw new UnauthorizedException('Password is required');

    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const hashedPassword: string = await bcrypt.hash(userData.password, 10);
    const newUser = await this.usersService.create({
      ...userData,
      password: hashedPassword,
    });

    const { password: _, ...result } = newUser;
    return result;
  }
}
