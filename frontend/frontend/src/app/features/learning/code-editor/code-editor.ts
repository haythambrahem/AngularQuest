import { Component, Input, Output, EventEmitter, OnInit, OnDestroy, ElementRef, ViewChild, AfterViewInit, PLATFORM_ID, Inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import type * as Monaco from 'monaco-editor';

@Component({
  selector: 'app-code-editor',
  imports: [CommonModule, FormsModule],
  templateUrl: './code-editor.html',
  styleUrl: './code-editor.scss',
})
export class CodeEditor implements OnInit, AfterViewInit, OnDestroy {
  @Input() initialCode: string = '';
  @Input() language: string = 'typescript';
  @Input() readOnly: boolean = false;
  @Output() codeChange = new EventEmitter<string>();
  @Output() runCode = new EventEmitter<string>();

  @ViewChild('editorContainer', { static: true }) editorContainer!: ElementRef<HTMLDivElement>;

  code: string = '';
  private editor: Monaco.editor.IStandaloneCodeEditor | null = null;
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit(): void {
    this.code = this.initialCode;
  }

  async ngAfterViewInit(): Promise<void> {
    if (!this.isBrowser) {
      return;
    }
    await this.initMonaco();
  }

  private async initMonaco(): Promise<void> {
    const monaco = await import('monaco-editor');
    
    // Configure Monaco environment for web workers
    (self as unknown as { MonacoEnvironment: Monaco.Environment }).MonacoEnvironment = {
      getWorkerUrl: (_moduleId: string, label: string) => {
        if (label === 'json') {
          return './assets/monaco/min/vs/language/json/json.worker.js';
        }
        if (label === 'css' || label === 'scss' || label === 'less') {
          return './assets/monaco/min/vs/language/css/css.worker.js';
        }
        if (label === 'html' || label === 'handlebars' || label === 'razor') {
          return './assets/monaco/min/vs/language/html/html.worker.js';
        }
        if (label === 'typescript' || label === 'javascript') {
          return './assets/monaco/min/vs/language/typescript/ts.worker.js';
        }
        return './assets/monaco/min/vs/editor/editor.worker.js';
      }
    };

    this.editor = monaco.editor.create(this.editorContainer.nativeElement, {
      value: this.code,
      language: this.language,
      theme: 'vs-dark',
      automaticLayout: true,
      minimap: { enabled: false },
      fontSize: 14,
      lineNumbers: 'on',
      roundedSelection: false,
      scrollBeyondLastLine: false,
      readOnly: this.readOnly,
      formatOnPaste: true,
      formatOnType: true,
    });

    this.editor.onDidChangeModelContent(() => {
      const value = this.editor?.getValue() || '';
      this.code = value;
      this.codeChange.emit(value);
    });
  }

  ngOnDestroy(): void {
    if (this.editor) {
      this.editor.dispose();
    }
  }

  onCodeChange(code: string): void {
    this.code = code;
    this.codeChange.emit(code);
  }

  onRunClick(): void {
    this.runCode.emit(this.code);
  }

  resetCode(): void {
    this.code = this.initialCode;
    if (this.editor) {
      this.editor.setValue(this.initialCode);
    }
    this.codeChange.emit(this.code);
  }
}
