import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface CodeExecutionResult {
  success: boolean;
  output: string;
  errors: string[];
  executionTime: number;
}

export interface TestResult {
  name: string;
  passed: boolean;
  message: string;
}

/**
 * Service for executing and validating code in a sandboxed environment.
 * 
 * ⚠️ SECURITY WARNING: This service uses the Function constructor for code execution,
 * which poses security risks as it can access the global scope. This implementation
 * is intended for DEVELOPMENT and DEMO purposes only.
 * 
 * For PRODUCTION use, code execution should be moved to a secure backend environment
 * with proper sandboxing (e.g., Docker containers, WebAssembly, or isolated VMs).
 */
@Injectable({
  providedIn: 'root'
})
export class CodeExecutionService {
  
  /**
   * Execute TypeScript/JavaScript code in a sandboxed environment.
   * 
   * ⚠️ WARNING: Uses Function constructor - NOT SAFE for production.
   * For production, this should be executed on a secure backend service.
   */
  executeCode(code: string): Observable<CodeExecutionResult> {
    const startTime = performance.now();
    
    try {
      // Create a sandboxed console to capture output
      const logs: string[] = [];
      const errors: string[] = [];
      
      const sandboxConsole = {
        log: (...args: unknown[]) => logs.push(args.map(arg => String(arg)).join(' ')),
        error: (...args: unknown[]) => errors.push(args.map(arg => String(arg)).join(' ')),
        warn: (...args: unknown[]) => logs.push('[WARN] ' + args.map(arg => String(arg)).join(' ')),
        info: (...args: unknown[]) => logs.push('[INFO] ' + args.map(arg => String(arg)).join(' '))
      };

      // Execute the code using Function constructor
      // WARNING: This approach has security implications - use backend execution in production
      const fn = new Function('console', code);
      fn(sandboxConsole);
      
      const executionTime = performance.now() - startTime;
      
      return of({
        success: errors.length === 0,
        output: logs.join('\n'),
        errors: errors,
        executionTime: executionTime
      });
    } catch (error) {
      const executionTime = performance.now() - startTime;
      return of({
        success: false,
        output: '',
        errors: [(error as Error).message],
        executionTime: executionTime
      });
    }
  }

  /**
   * Run test cases against the submitted code.
   * 
   * ⚠️ WARNING: Uses Function constructor - NOT SAFE for production.
   * For production, test execution should be on a secure backend service.
   */
  runTests(code: string, testCases: string[]): Observable<TestResult[]> {
    const results: TestResult[] = [];
    
    for (let i = 0; i < testCases.length; i++) {
      const testCase = testCases[i];
      try {
        const fullCode = `${code}\n${testCase}`;
        // WARNING: Function constructor execution - use backend in production
        const fn = new Function(fullCode);
        fn();
        results.push({
          name: `Test ${i + 1}`,
          passed: true,
          message: 'Passed'
        });
      } catch (error) {
        results.push({
          name: `Test ${i + 1}`,
          passed: false,
          message: (error as Error).message
        });
      }
    }
    
    return of(results);
  }

  /**
   * Validate TypeScript/JavaScript syntax.
   * 
   * ⚠️ WARNING: Uses Function constructor for basic validation.
   * For proper TypeScript validation, consider using a TypeScript parser library.
   */
  validateSyntax(code: string): Observable<{ valid: boolean; errors: string[] }> {
    try {
      // Basic syntax validation using Function constructor
      // WARNING: This has security implications - consider using a parser library in production
      new Function(code);
      return of({ valid: true, errors: [] });
    } catch (error) {
      return of({ valid: false, errors: [(error as Error).message] });
    }
  }
}
