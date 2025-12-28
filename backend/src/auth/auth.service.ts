import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { CreateUserDto, LoginDto } from './dto/auth.dto';

// Mock user storage for development
const mockUsers: any[] = [
  {
    id: '1',
    username: 'admin',
    email: 'admin@example.com',
    password: '$2a$10$...', // Will be set in constructor
    role: 'admin',
  }
];

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
  ) {
    // Initialize default user on service creation
    this.initializeDefaultUsers();
  }

  private async initializeDefaultUsers() {
    // Check if admin user exists
    const adminExists = mockUsers.find(u => u.username === 'admin');
    if (adminExists && adminExists.password !== '$2a$10$...') {
      return; // Already initialized
    }

    const hashedPassword = await bcrypt.hash('password123', 10);
    mockUsers[0].password = hashedPassword;
  }

  async register(createUserDto: CreateUserDto) {
    const { username, email, password } = createUserDto;

    const existingUser = mockUsers.find(u => u.username === username || u.email === email);
    if (existingUser) {
      throw new BadRequestException('Username or email already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = {
      id: Date.now().toString(),
      username,
      email,
      password: hashedPassword,
      role: 'user',
    };

    mockUsers.push(user);

    const token = this.jwtService.sign({ sub: user.id, username: user.username });

    return {
      message: 'User registered successfully',
      access_token: token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    };
  }

  async login(loginDto: LoginDto) {
    const { username, password } = loginDto;

    const user = mockUsers.find(u => u.username === username);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const token = this.jwtService.sign({ sub: user.id, username: user.username });

    return {
      access_token: token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    };
  }

  async validateToken(token: string) {
    try {
      return this.jwtService.verify(token);
    } catch (error) {
      throw new UnauthorizedException('Invalid token');
    }
  }
}
