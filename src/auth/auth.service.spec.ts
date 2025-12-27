import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AuthService],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('return success for valid input', () => {
    const res = service.validateUser({ email: 'test@example.com', password: 'password123' });
    // expect(res).toEqual({
    //     success: true,
    //     accessToken: "mockToken123",
    // });
    expect(res).toBeDefined();
    expect(res.success).toBe(true);
    expect(res.accessToken).toBeDefined();
    expect(res.refreshToken).toBeDefined();
  });

  it('return error for empty email', () => {
    const res = service.validateUser({ email: '', password: 'password123' });
    expect(res.success).toBe(false);
    expect(res.error).toBeDefined();
  });

  it('return error for empty password', () => {
    const res = service.validateUser({ email: 'test@example.com', password: '' });
    expect(res.success).toBe(false);
    expect(res.error).toBeDefined();
  });

  it('return error for wrong Email format', () => {
    const res = service.validateUser({ email: 'test&example.com', password: 'password1234' });
    expect(res.success).toBe(false);
    expect(res.error).toBeDefined();
  });



});