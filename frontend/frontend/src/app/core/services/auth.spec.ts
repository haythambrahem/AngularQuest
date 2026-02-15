import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';

import { AuthService } from './auth';
import { LoginRequest, RegisterRequest, AuthResponse, User } from '../models/user.model';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  const mockUser: User = {
    id: 1,
    username: 'testuser',
    email: 'test@example.com',
    level: 1,
    totalXp: 0,
    currentStreak: 0,
    longestStreak: 0,
    hearts: 5,
    role: 'USER',
    createdAt: '2024-01-01'
  };

  const mockAuthResponse: AuthResponse = {
    token: 'test-token',
    type: 'Bearer',
    user: mockUser
  };

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should login and store token', () => {
    const loginRequest: LoginRequest = {
      usernameOrEmail: 'testuser',
      password: 'password123'
    };

    service.login(loginRequest).subscribe(response => {
      expect(response).toEqual(mockAuthResponse);
      expect(localStorage.getItem('auth_token')).toBe('test-token');
    });

    const req = httpMock.expectOne('/api/auth/login');
    expect(req.request.method).toBe('POST');
    req.flush(mockAuthResponse);
  });

  it('should register and store token', () => {
    const registerRequest: RegisterRequest = {
      username: 'newuser',
      email: 'new@example.com',
      password: 'password123'
    };

    service.register(registerRequest).subscribe(response => {
      expect(response).toEqual(mockAuthResponse);
      expect(localStorage.getItem('auth_token')).toBe('test-token');
    });

    const req = httpMock.expectOne('/api/auth/register');
    expect(req.request.method).toBe('POST');
    req.flush(mockAuthResponse);
  });

  it('should logout and clear storage', () => {
    localStorage.setItem('auth_token', 'test-token');
    localStorage.setItem('current_user', JSON.stringify(mockUser));

    service.logout();

    expect(localStorage.getItem('auth_token')).toBeNull();
    expect(localStorage.getItem('current_user')).toBeNull();
    expect(service.getCurrentUser()).toBeNull();
  });

  it('should return token from storage', () => {
    localStorage.setItem('auth_token', 'stored-token');
    expect(service.getToken()).toBe('stored-token');
  });

  it('should check authentication status', () => {
    expect(service.isAuthenticated()).toBe(false);
    localStorage.setItem('auth_token', 'test-token');
    expect(service.isAuthenticated()).toBe(true);
  });
});
