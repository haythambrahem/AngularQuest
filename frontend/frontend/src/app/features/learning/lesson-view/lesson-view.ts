import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { LessonService } from '../../../core/services/lesson';
import { ExerciseService } from '../../../core/services/exercise';
import { ProgressService } from '../../../core/services/progress';
import { AuthService } from '../../../core/services/auth';
import { GamificationService } from '../../../core/services/gamification';
import { Lesson } from '../../../core/models/lesson.model';
import { Exercise, ExerciseType } from '../../../core/models/exercise.model';
import { CodeEditor } from '../code-editor/code-editor';

const DEFAULT_HEARTS = 5;

@Component({
  selector: 'app-lesson-view',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, CodeEditor],
  templateUrl: './lesson-view.html',
  styleUrl: './lesson-view.scss',
})
export class LessonView implements OnInit, OnDestroy {
  lesson: Lesson | null = null;
  exercises: Exercise[] = [];
  currentExerciseIndex = 0;
  loading = true;
  error: string | null = null;

  // Exercise state
  userAnswer = '';
  isAnswerCorrect: boolean | null = null;
  feedbackMessage = '';
  showHint = false;
  correctAnswersCount = 0;
  attemptedCount = 0;

  // Hearts/Lives
  hearts = DEFAULT_HEARTS;

  private destroy$ = new Subject<void>();
  private lessonId: number | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private lessonService: LessonService,
    private exerciseService: ExerciseService,
    private progressService: ProgressService,
    private authService: AuthService,
    private gamificationService: GamificationService
  ) {}

  ngOnInit(): void {
    const user = this.authService.getCurrentUser();
    if (user) {
      this.hearts = user.hearts;
    }

    this.route.params
      .pipe(takeUntil(this.destroy$))
      .subscribe(params => {
        this.lessonId = +params['id'];
        this.loadLesson();
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadLesson(): void {
    if (!this.lessonId) return;

    this.loading = true;
    this.error = null;

    this.lessonService.getLessonById(this.lessonId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (lesson) => {
          this.lesson = lesson;
          this.loadExercises();
        },
        error: (err) => {
          console.error('Error loading lesson:', err);
          this.error = 'Failed to load lesson.';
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
          this.exercises = exercises.sort((a, b) => a.orderIndex - b.orderIndex);
          this.loading = false;
        },
        error: (err) => {
          console.error('Error loading exercises:', err);
          this.error = 'Failed to load exercises.';
          this.loading = false;
        }
      });
  }

  get currentExercise(): Exercise | null {
    return this.exercises[this.currentExerciseIndex] || null;
  }

  get progressPercent(): number {
    if (this.exercises.length === 0) return 0;
    return ((this.currentExerciseIndex + 1) / this.exercises.length) * 100;
  }

  onCodeChange(code: string): void {
    this.userAnswer = code;
  }

  submitAnswer(): void {
    if (!this.currentExercise) return;

    this.attemptedCount++;
    this.exerciseService.validateAnswer(this.currentExercise.id, this.userAnswer)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (result) => {
          this.isAnswerCorrect = result.correct;
          this.feedbackMessage = result.message;

          if (result.correct) {
            this.correctAnswersCount++;
          } else {
            this.hearts = Math.max(0, this.hearts - 1);
          }
        },
        error: (err) => {
          console.error('Error validating answer:', err);
          this.feedbackMessage = 'Error checking your answer. Please try again.';
        }
      });
  }

  nextExercise(): void {
    if (this.currentExerciseIndex < this.exercises.length - 1) {
      this.currentExerciseIndex++;
      this.resetExerciseState();
    } else {
      this.completeLesson();
    }
  }

  previousExercise(): void {
    if (this.currentExerciseIndex > 0) {
      this.currentExerciseIndex--;
      this.resetExerciseState();
    }
  }

  resetExerciseState(): void {
    this.userAnswer = '';
    this.isAnswerCorrect = null;
    this.feedbackMessage = '';
    this.showHint = false;
  }

  toggleHint(): void {
    this.showHint = !this.showHint;
  }

  completeLesson(): void {
    const user = this.authService.getCurrentUser();
    if (!user || !this.lessonId) {
      this.router.navigate(['/dashboard']);
      return;
    }

    this.progressService.updateProgress(user.id, this.lessonId, this.correctAnswersCount)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.gamificationService.checkAndAwardAchievements(user.id)
            .pipe(takeUntil(this.destroy$))
            .subscribe();

          this.router.navigate(['/dashboard'], {
            queryParams: {
              completed: this.lessonId,
              score: this.correctAnswersCount,
              total: this.exercises.length
            }
          });
        },
        error: (err) => {
          console.error('Error completing lesson:', err);
          this.router.navigate(['/dashboard']);
        }
      });
  }

  exitLesson(): void {
    this.router.navigate(['/dashboard']);
  }

  getExerciseTypeLabel(type: ExerciseType): string {
    const labels: { [key: string]: string } = {
      'MULTIPLE_CHOICE': 'Multiple Choice',
      'CODE_COMPLETION': 'Complete the Code',
      'CODE_FROM_SCRATCH': 'Write Code',
      'BUG_FIX': 'Fix the Bug',
      'DRAG_AND_DROP': 'Drag & Drop',
      'TRUE_FALSE': 'True or False'
    };
    return labels[type] || type;
  }
}
