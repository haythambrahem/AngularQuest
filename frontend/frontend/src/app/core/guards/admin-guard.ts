import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth';

export const adminGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.isAuthenticated()) {
    router.navigate(['/auth/login'], { 
      queryParams: { returnUrl: state.url } 
    });
    return false;
  }

  const currentUser = authService.getCurrentUser();
  if (currentUser && currentUser.role === 'ADMIN') {
    return true;
  }

  // Redirect non-admins to dashboard
  router.navigate(['/dashboard']);
  return false;
};
