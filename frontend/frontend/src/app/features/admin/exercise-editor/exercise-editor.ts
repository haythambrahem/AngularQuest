import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { AdminService } from '../../../core/services/admin';
import { ExerciseService } from '../../../core/services/exercise';
import { CodeEditor } from '../../learning/code-editor/code-editor';
import { ExerciseType } from '../../../core/models/exercise.model';

@Component({
  selector: 'app-exercise-editor',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, CodeEditor],
  templateUrl: './exercise-editor.html',
  styleUrl: './exercise-editor.scss',
})
export class ExerciseEditorComponent implements OnInit, OnDestroy {
  exerciseForm: FormGroup;
  lessonId: number | null = null;
  exerciseId: number | null = null;
  isEditMode = false;

  loading = false;
  saving = false;

  exerciseTypes = Object.values(ExerciseType);
  selectedType: ExerciseType = ExerciseType.CODE_COMPLETION;

  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private adminService: AdminService,
    private exerciseService: ExerciseService
  ) {
    this.exerciseForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required]],
      type: [ExerciseType.CODE_COMPLETION, Validators.required],
      question: ['', Validators.required],
      starterCode: [''],
      solution: ['', Validators.required],
      testCases: [''],
      hint: [''],
      points: [10, [Validators.required, Validators.min(1)]]
    });
  }

  ngOnInit(): void {
    const lessonIdParam = this.route.snapshot.paramMap.get('lessonId');
    const idParam = this.route.snapshot.paramMap.get('id');

    if (lessonIdParam) {
      this.lessonId = +lessonIdParam;
    }

    if (idParam && idParam !== 'new') {
      this.exerciseId = +idParam;
      this.isEditMode = true;
      this.loadExercise();
    }

    // Watch type changes
    this.exerciseForm.get('type')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(type => {
        this.selectedType = type;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadExercise(): void {
    if (!this.exerciseId) return;

    this.loading = true;

    this.exerciseService.getExerciseById(this.exerciseId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (exercise) => {
          this.selectedType = exercise.type;
          this.exerciseForm.patchValue({
            title: exercise.title,
            description: exercise.description,
            type: exercise.type,
            question: exercise.question,
            starterCode: exercise.starterCode || '',
            solution: exercise.solution,
            testCases: exercise.testCases || '',
            hint: exercise.hint || '',
            points: exercise.points
          });
          this.loading = false;
        },
        error: (err) => {
          console.error('Error loading exercise:', err);
          this.loading = false;
        }
      });
  }

  onStarterCodeChange(code: string): void {
    this.exerciseForm.patchValue({ starterCode: code });
  }

  onSolutionChange(code: string): void {
    this.exerciseForm.patchValue({ solution: code });
  }

  saveExercise(): void {
    if (this.exerciseForm.invalid) {
      Object.keys(this.exerciseForm.controls).forEach(key => {
        this.exerciseForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.saving = true;
    const exerciseData = this.exerciseForm.value;

    if (this.isEditMode && this.exerciseId) {
      // Update
      this.adminService.updateExercise(this.exerciseId, exerciseData)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => {
            this.saving = false;
            this.goBack();
          },
          error: (err) => {
            console.error('Error updating exercise:', err);
            this.saving = false;
          }
        });
    } else if (this.lessonId) {
      // Create
      this.adminService.createExercise(this.lessonId, exerciseData)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => {
            this.saving = false;
            this.goBack();
          },
          error: (err) => {
            console.error('Error creating exercise:', err);
            this.saving = false;
          }
        });
    }
  }

  goBack(): void {
    if (this.lessonId) {
      this.router.navigate(['/admin/lesson', this.lessonId]);
    } else {
      this.router.navigate(['/admin']);
    }
  }

  cancel(): void {
    if (confirm('Discard changes?')) {
      this.goBack();
    }
  }

  get isCodeExercise(): boolean {
    return this.selectedType === ExerciseType.CODE_COMPLETION ||
           this.selectedType === ExerciseType.CODE_FROM_SCRATCH ||
           this.selectedType === ExerciseType.BUG_FIX;
  }

  get isFormValid(): boolean {
    return this.exerciseForm.valid;
  }
}
