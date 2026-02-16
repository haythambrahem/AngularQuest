import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { AdminService } from '../../../core/services/admin';
import { ExerciseService } from '../../../core/services/exercise';
import { Exercise, ExerciseType } from '../../../core/models/exercise.model';

@Component({
  selector: 'app-exercise-editor',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './exercise-editor.html',
  styleUrl: './exercise-editor.scss',
})
export class ExerciseEditorComponent implements OnInit, OnDestroy {
  exercise: Partial<Exercise> = {
    title: '',
    description: '',
    orderIndex: 1,
    type: ExerciseType.MULTIPLE_CHOICE,
    question: '',
    starterCode: '',
    solution: '',
    testCases: '',
    hint: '',
    points: 10,
  };
  isEditMode = false;
  exerciseId: number | null = null;
  lessonId: number | null = null;
  loading = true;
  saving = false;

  exerciseTypes = Object.values(ExerciseType);

  private destroy$ = new Subject<void>();

  constructor(
    private adminService: AdminService,
    private exerciseService: ExerciseService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const lessonIdParam = this.route.snapshot.paramMap.get('lessonId');
    const idParam = this.route.snapshot.paramMap.get('id');

    if (lessonIdParam) {
      this.lessonId = +lessonIdParam;
    }

    if (idParam && idParam !== 'new') {
      this.isEditMode = true;
      this.exerciseId = +idParam;
      this.loadExercise();
    } else {
      this.loading = false;
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadExercise(): void {
    if (!this.exerciseId) return;

    this.exerciseService.getExerciseById(this.exerciseId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (exercise) => {
          this.exercise = { ...exercise };
          this.loading = false;
        },
        error: (err) => {
          console.error('Error loading exercise:', err);
          this.loading = false;
        }
      });
  }

  save(): void {
    this.saving = true;

    if (this.isEditMode && this.exerciseId) {
      this.adminService.updateExercise(this.exerciseId, this.exercise)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => {
            this.saving = false;
            this.navigateBack();
          },
          error: (err) => {
            console.error('Error updating exercise:', err);
            this.saving = false;
          }
        });
    } else if (this.lessonId) {
      this.adminService.createExercise(this.lessonId, this.exercise)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => {
            this.saving = false;
            this.navigateBack();
          },
          error: (err) => {
            console.error('Error creating exercise:', err);
            this.saving = false;
          }
        });
    }
  }

  cancel(): void {
    this.navigateBack();
  }

  navigateBack(): void {
    if (this.lessonId) {
      this.router.navigate(['/admin/lesson', this.lessonId]);
    } else {
      this.router.navigate(['/admin']);
    }
  }
}
