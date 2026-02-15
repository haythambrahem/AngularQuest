import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MonacoEditorModule } from 'ngx-monaco-editor-v2';

@Component({
  selector: 'app-code-editor',
  imports: [CommonModule, FormsModule, MonacoEditorModule],
  templateUrl: './code-editor.html',
  styleUrl: './code-editor.scss',
})
export class CodeEditor implements OnInit {
  @Input() initialCode: string = '';
  @Input() language: string = 'typescript';
  @Input() readOnly: boolean = false;
  @Output() codeChange = new EventEmitter<string>();
  @Output() runCode = new EventEmitter<string>();

  code: string = '';
  editorOptions: Record<string, unknown> = {};

  ngOnInit(): void {
    this.code = this.initialCode;
    this.editorOptions = {
      theme: 'vs-dark',
      language: this.language,
      automaticLayout: true,
      minimap: { enabled: false },
      fontSize: 14,
      lineNumbers: 'on',
      roundedSelection: false,
      scrollBeyondLastLine: false,
      readOnly: this.readOnly,
      formatOnPaste: true,
      formatOnType: true,
    };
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
    this.codeChange.emit(this.code);
  }
}
