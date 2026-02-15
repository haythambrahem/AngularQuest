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

@Injectable({
  providedIn: 'root'
})
export class CodeExecutionService {
  
  /**
   * Execute TypeScript/JavaScript code in a sandboxed environment
   * Note: For production, this should be executed on the backend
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

      // Execute the code in a sandboxed environment
      // Note: This is a simplified implementation. For production, use a backend service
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
   * Run test cases against the submitted code
   */
  runTests(code: string, testCases: string[]): Observable<TestResult[]> {
    const results: TestResult[] = [];
    
    for (let i = 0; i < testCases.length; i++) {
      const testCase = testCases[i];
      try {
        const fullCode = `${code}\n${testCase}`;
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
   * Validate TypeScript syntax (basic validation)
   */
  validateSyntax(code: string): Observable<{ valid: boolean; errors: string[] }> {
    try {
      // Basic syntax validation using Function constructor
      new Function(code);
      return of({ valid: true, errors: [] });
    } catch (error) {
      return of({ valid: false, errors: [(error as Error).message] });
    }
  }
}
