import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { randomUUID } from 'crypto';

import { InMemoryDatabaseService } from '../../infrastructure/database/in-memory-database.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(private readonly db: InMemoryDatabaseService) {}

  register(payload: RegisterDto) {
    const existing = this.db.users.find((user) => user.email === payload.email);
    if (existing) {
      throw new ConflictException('User already exists');
    }

    const user = {
      id: `usr_${randomUUID()}`,
      role: 'customer' as const,
      createdAt: new Date().toISOString(),
      ...payload,
    };

    this.db.users.push(user);

    return this.issueTokens(user.id, user.email, user.role);
  }

  login(payload: LoginDto) {
    const user = this.db.users.find(
      (entry) => entry.email === payload.email && entry.password === payload.password,
    );

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return this.issueTokens(user.id, user.email, user.role);
  }

  private issueTokens(userId: string, email: string, role: string) {
    const accessToken = Buffer.from(`${userId}:${email}:${role}:access`).toString('base64url');
    const refreshToken = Buffer.from(`${userId}:${email}:${role}:refresh`).toString('base64url');

    return {
      userId,
      role,
      accessToken,
      refreshToken,
      expiresIn: 3600,
    };
  }
}
