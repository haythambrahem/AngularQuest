import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';

import { Register } from './register';

describe('Register', () => {
  let component: Register;
  let fixture: ComponentFixture<Register>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Register],
      providers: [
        provideHttpClient(),
        provideRouter([])
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Register);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have a register form with required fields', () => {
    expect(component.registerForm).toBeTruthy();
    expect(component.registerForm.get('username')).toBeTruthy();
    expect(component.registerForm.get('email')).toBeTruthy();
    expect(component.registerForm.get('password')).toBeTruthy();
    expect(component.registerForm.get('firstName')).toBeTruthy();
    expect(component.registerForm.get('lastName')).toBeTruthy();
  });

  it('should have invalid form when required fields are empty', () => {
    expect(component.registerForm.valid).toBeFalsy();
  });

  it('should have valid form when required fields are filled correctly', () => {
    component.registerForm.patchValue({
      username: 'testuser',
      email: 'test@example.com',
      password: 'password123',
      firstName: 'John',
      lastName: 'Doe'
    });
    expect(component.registerForm.valid).toBeTruthy();
  });

  it('should validate email format', () => {
    component.registerForm.patchValue({
      username: 'testuser',
      email: 'invalid-email',
      password: 'password123'
    });
    expect(component.registerForm.get('email')?.hasError('email')).toBeTruthy();
  });

  it('should validate minimum password length', () => {
    component.registerForm.patchValue({
      username: 'testuser',
      email: 'test@example.com',
      password: '12345'
    });
    expect(component.registerForm.get('password')?.hasError('minlength')).toBeTruthy();
  });
});
