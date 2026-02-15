import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideMonacoEditor } from 'ngx-monaco-editor-v2';
import { vi } from 'vitest';

import { CodeEditor } from './code-editor';

describe('CodeEditor', () => {
  let component: CodeEditor;
  let fixture: ComponentFixture<CodeEditor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CodeEditor],
      providers: [provideMonacoEditor()]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CodeEditor);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default language as typescript', () => {
    expect(component.language).toBe('typescript');
  });

  it('should initialize code from initialCode', () => {
    component.initialCode = 'console.log("test");';
    component.ngOnInit();
    expect(component.code).toBe('console.log("test");');
  });

  it('should emit codeChange when code changes', () => {
    const spy = vi.spyOn(component.codeChange, 'emit');
    component.onCodeChange('new code');
    expect(spy).toHaveBeenCalledWith('new code');
  });

  it('should emit runCode when run button is clicked', () => {
    const spy = vi.spyOn(component.runCode, 'emit');
    component.code = 'test code';
    component.onRunClick();
    expect(spy).toHaveBeenCalledWith('test code');
  });

  it('should reset code to initialCode', () => {
    component.initialCode = 'initial';
    component.code = 'modified';
    component.resetCode();
    expect(component.code).toBe('initial');
  });
});
