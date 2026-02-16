import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { AdminService } from '../../../core/services/admin';
import { ExerciseService } from '../../../core/services/exercise';
import { Lesson, Difficulty, Category } from '../../../core/models/lesson.model';
import { Exercise } from '../../../core/models/exercise.model';

@Component({
  selector: 'app-lesson-editor',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './lesson-editor.html',
  styleUrl: './lesson-editor.scss',
})
export class LessonEditorComponent implements OnInit, OnDestroy {
  lesson: Partial<Lesson> = {
    title: '',
    description: '',
    orderIndex: 1,
    difficulty: Difficulty.BEGINNER,
    category: Category.BASICS,
    xpReward: 100,
    estimatedMinutes: 30,
    isPublished: false,
  };
  exercises: Exercise[] = [];
  isEditMode = false;
  lessonId: number | null = null;
  loading = true;
  saving = false;

  difficulties = Object.values(Difficulty);
  categories = Object.values(Category);

  private destroy$ = new Subject<void>();

  constructor(
    private adminService: AdminService,
    private exerciseService: ExerciseService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam && idParam !== 'new') {
      this.isEditMode = true;
      this.lessonId = +idParam;
      this.loadLesson();
    } else {
      this.loading = false;
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadLesson(): void {
    if (!this.lessonId) return;

    this.adminService.getAllLessons()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (lessons) => {
          const lesson = lessons.find(l => l.id === this.lessonId);
          if (lesson) {
            this.lesson = { ...lesson };
            this.loadExercises();
          }
          this.loading = false;
        },
        error: (err) => {
          console.error('Error loading lesson:', err);
          this.loading = false;
        }
      });
  }

  loadExercises(): void {
    if (!this.lessonId) return;

    this.exerciseService.getExercisesByLesson(this.lessonId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (exercises) => {
          this.exercises = exercises;
        },
        error: (err) => console.error('Error loading exercises:', err)
      });
  }

  save(): void {
    this.saving = true;

    if (this.isEditMode && this.lessonId) {
      this.adminService.updateLesson(this.lessonId, this.lesson)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => {
            this.saving = false;
            this.router.navigate(['/admin']);
          },
          error: (err) => {
            console.error('Error updating lesson:', err);
            this.saving = false;
          }
        });
    } else {
      this.adminService.createLesson(this.lesson)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => {
            this.saving = false;
            this.router.navigate(['/admin']);
          },
          error: (err) => {
            console.error('Error creating lesson:', err);
            this.saving = false;
          }
        });
    }
  }

  cancel(): void {
    this.router.navigate(['/admin']);
  }

  addExercise(): void {
    if (this.lessonId) {
      this.router.navigate(['/admin/lesson', this.lessonId, 'exercise', 'new']);
    }
  }

  editExercise(exercise: Exercise): void {
    if (this.lessonId) {
      this.router.navigate(['/admin/lesson', this.lessonId, 'exercise', exercise.id]);
    }
  }
}
