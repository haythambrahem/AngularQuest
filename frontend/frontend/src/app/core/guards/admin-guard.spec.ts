import { TestBed } from '@angular/core/testing';
import { Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { vi } from 'vitest';

import { adminGuard } from './admin-guard';
import { AuthService } from '../services/auth';
import { User } from '../models/user.model';

describe('adminGuard', () => {
  let mockAuthService: {
    isAuthenticated: ReturnType<typeof vi.fn>;
    getCurrentUser: ReturnType<typeof vi.fn>;
  };
  let mockRouter: {
    navigate: ReturnType<typeof vi.fn>;
  };
  let mockRoute: ActivatedRouteSnapshot;
  let mockState: RouterStateSnapshot;

  const adminUser: User = {
    id: 1,
    username: 'admin',
    email: 'admin@example.com',
    level: 1,
    totalXp: 0,
    currentStreak: 0,
    longestStreak: 0,
    hearts: 5,
    role: 'ADMIN',
    createdAt: '2024-01-01'
  };

  const regularUser: User = {
    id: 2,
    username: 'user',
    email: 'user@example.com',
    level: 1,
    totalXp: 0,
    currentStreak: 0,
    longestStreak: 0,
    hearts: 5,
    role: 'USER',
    createdAt: '2024-01-01'
  };

  beforeEach(() => {
    mockAuthService = {
      isAuthenticated: vi.fn(),
      getCurrentUser: vi.fn()
    };
    mockRouter = {
      navigate: vi.fn()
    };

    TestBed.configureTestingModule({
      providers: [
        { provide: AuthService, useValue: mockAuthService },
        { provide: Router, useValue: mockRouter }
      ]
    });

    mockRoute = {} as ActivatedRouteSnapshot;
    mockState = { url: '/admin' } as RouterStateSnapshot;
  });

  it('should be created', () => {
    expect(adminGuard).toBeTruthy();
  });

  it('should allow access for authenticated admin users', () => {
    mockAuthService.isAuthenticated.mockReturnValue(true);
    mockAuthService.getCurrentUser.mockReturnValue(adminUser);

    const result = TestBed.runInInjectionContext(() => 
      adminGuard(mockRoute, mockState)
    );

    expect(result).toBe(true);
    expect(mockRouter.navigate).not.toHaveBeenCalled();
  });

  it('should redirect to login for unauthenticated users', () => {
    mockAuthService.isAuthenticated.mockReturnValue(false);

    const result = TestBed.runInInjectionContext(() => 
      adminGuard(mockRoute, mockState)
    );

    expect(result).toBe(false);
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/auth/login'], {
      queryParams: { returnUrl: '/admin' }
    });
  });

  it('should redirect to dashboard for non-admin authenticated users', () => {
    mockAuthService.isAuthenticated.mockReturnValue(true);
    mockAuthService.getCurrentUser.mockReturnValue(regularUser);

    const result = TestBed.runInInjectionContext(() => 
      adminGuard(mockRoute, mockState)
    );

    expect(result).toBe(false);
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard']);
  });

  it('should redirect to dashboard when user is null', () => {
    mockAuthService.isAuthenticated.mockReturnValue(true);
    mockAuthService.getCurrentUser.mockReturnValue(null);

    const result = TestBed.runInInjectionContext(() => 
      adminGuard(mockRoute, mockState)
    );

    expect(result).toBe(false);
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard']);
  });
});
