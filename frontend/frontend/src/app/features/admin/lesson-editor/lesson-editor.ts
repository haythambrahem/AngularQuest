import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AdminService } from '../../../core/services/admin';
import { ExerciseService } from '../../../core/services/exercise';
import { Lesson, Category, Difficulty } from '../../../core/models/lesson.model';
import { Exercise, ExerciseType } from '../../../core/models/exercise.model';

@Component({
  selector: 'app-lesson-editor',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './lesson-editor.html',
  styleUrl: './lesson-editor.scss',
})
export class LessonEditorComponent implements OnInit {
  lessonForm: FormGroup;
  lessonId: number | null = null;
  isEditMode = false;

  exercises: Exercise[] = [];
  currentTab: 'details' | 'exercises' = 'details';

  loading = false;
  saving = false;

  categories = Object.values(Category);
  difficulties = Object.values(Difficulty);

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private adminService: AdminService,
    private exerciseService: ExerciseService
  ) {
    this.lessonForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      category: [Category.BASICS, Validators.required],
      difficulty: [Difficulty.BEGINNER, Validators.required],
      xpReward: [50, [Validators.required, Validators.min(10)]],
      estimatedMinutes: [10, [Validators.required, Validators.min(1)]],
      theory: [''],
      videoUrl: [''],
      thumbnailUrl: [''],
      isPublished: [false]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id && id !== 'new') {
      this.lessonId = Number(id);
      this.isEditMode = true;
      this.loadLesson();
    }
  }

  loadLesson(): void {
    if (!this.lessonId) return;

    this.loading = true;

    this.adminService.getAllLessons().subscribe({
      next: (lessons) => {
        const lesson = lessons.find(l => l.id === this.lessonId);

        if (lesson) {
          this.lessonForm.patchValue({
            title: lesson.title,
            description: lesson.description,
            category: lesson.category,
            difficulty: lesson.difficulty,
            xpReward: lesson.xpReward,
            estimatedMinutes: lesson.estimatedMinutes,
            theory: lesson.theory || '',
            videoUrl: lesson.videoUrl || '',
            thumbnailUrl: lesson.thumbnailUrl || '',
            isPublished: lesson.isPublished
          });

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

    this.exerciseService.getExercisesByLesson(this.lessonId).subscribe({
      next: (exercises) => {
        this.exercises = exercises;
      },
      error: (err) => console.error('Error loading exercises:', err)
    });
  }

  saveLesson(): void {
    if (this.lessonForm.invalid) {
      Object.keys(this.lessonForm.controls).forEach(key => {
        this.lessonForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.saving = true;
    const lessonData = this.lessonForm.value;

    if (this.isEditMode && this.lessonId) {
      // Update existing lesson
      this.adminService.updateLesson(this.lessonId, lessonData).subscribe({
        next: () => {
          this.saving = false;
          alert('Lesson updated successfully!');
        },
        error: (err) => {
          console.error('Error updating lesson:', err);
          this.saving = false;
          alert('Error updating lesson');
        }
      });
    } else {
      // Create new lesson
      this.adminService.createLesson(lessonData).subscribe({
        next: (lesson) => {
          this.saving = false;
          alert('Lesson created successfully!');
          this.router.navigate(['/admin/lesson', lesson.id]);
        },
        error: (err) => {
          console.error('Error creating lesson:', err);
          this.saving = false;
          alert('Error creating lesson');
        }
      });
    }
  }

  createExercise(): void {
    if (!this.lessonId) {
      alert('Please save the lesson first before adding exercises');
      return;
    }

    this.router.navigate(['/admin/lesson', this.lessonId, 'exercise', 'new']);
  }

  editExercise(exercise: Exercise): void {
    this.router.navigate(['/admin/lesson', this.lessonId, 'exercise', exercise.id]);
  }

  deleteExercise(exercise: Exercise): void {
    if (!confirm(`Delete exercise "${exercise.title}"?`)) return;

    this.exerciseService.deleteExercise(exercise.id).subscribe({
      next: () => {
        this.exercises = this.exercises.filter(e => e.id !== exercise.id);
        alert('Exercise deleted successfully');
      },
      error: (err) => {
        console.error('Error deleting exercise:', err);
        alert('Error deleting exercise');
      }
    });
  }

  moveExercise(index: number, direction: 'up' | 'down'): void {
    const newIndex = direction === 'up' ? index - 1 : index + 1;

    if (newIndex < 0 || newIndex >= this.exercises.length) return;

    // Swap exercises
    [this.exercises[index], this.exercises[newIndex]] = [this.exercises[newIndex], this.exercises[index]];

    // Update order on server
    const exerciseIds = this.exercises.map(e => e.id);

    if (this.lessonId) {
      this.adminService.reorderExercises(this.lessonId, exerciseIds).subscribe({
        next: () => console.log('Exercises reordered'),
        error: (err) => console.error('Error reordering exercises:', err)
      });
    }
  }

  togglePublish(): void {
    const currentValue = this.lessonForm.get('isPublished')?.value;
    this.lessonForm.patchValue({ isPublished: !currentValue });
  }

  cancel(): void {
    if (confirm('Discard changes?')) {
      this.router.navigate(['/admin']);
    }
  }

  getExerciseTypeIcon(type: ExerciseType): string {
    const icons: { [key: string]: string } = {
      'MULTIPLE_CHOICE': '☑️',
      'CODE_COMPLETION': '📝',
      'CODE_FROM_SCRATCH': '💻',
      'BUG_FIX': '🐛',
      'DRAG_AND_DROP': '🎯',
      'TRUE_FALSE': '✅'
    };
    return icons[type] || '📄';
  }

  get isFormValid(): boolean {
    return this.lessonForm.valid;
  }
}
