import { TestBed } from '@angular/core/testing';
import { CodeExecutionService } from './code-execution';
import { firstValueFrom } from 'rxjs';

describe('CodeExecutionService', () => {
  let service: CodeExecutionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CodeExecutionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should execute simple code successfully', async () => {
    const code = 'console.log("Hello, World!")';
    const result = await firstValueFrom(service.executeCode(code));
    expect(result.success).toBe(true);
    expect(result.output).toContain('Hello, World!');
  });

  it('should catch errors in code execution', async () => {
    const code = 'throw new Error("Test error")';
    const result = await firstValueFrom(service.executeCode(code));
    expect(result.success).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });

  it('should validate correct syntax', async () => {
    const code = 'const x = 5; console.log(x);';
    const result = await firstValueFrom(service.validateSyntax(code));
    expect(result.valid).toBe(true);
    expect(result.errors.length).toBe(0);
  });

  it('should detect invalid syntax', async () => {
    const code = 'const x = ;'; // Invalid syntax
    const result = await firstValueFrom(service.validateSyntax(code));
    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });
});
