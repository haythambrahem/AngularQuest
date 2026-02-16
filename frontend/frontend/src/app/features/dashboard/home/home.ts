import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth';
import { UserService } from '../../../core/services/user';
import { LessonService } from '../../../core/services/lesson';
import { ProgressService } from '../../../core/services/progress';
import { User } from '../../../core/models/user.model';
import { Lesson } from '../../../core/models/lesson.model';
import { Progress } from '../../../core/models/progress.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  currentUser: User | null = null;
  lessons: Lesson[] = [];
  userProgress: Progress[] = [];
  completedLessonsCount: number = 0;
  loading = true;

  // Stats calculées
  nextLevelXp: number = 0;
  xpProgress: number = 0;
  recentLessons: Lesson[] = [];

  constructor(
    private authService: AuthService,
    private userService: UserService,
    private lessonService: LessonService,
    private progressService: ProgressService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.loading = true;

    // Charger l'utilisateur courant
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
      if (user) {
        this.calculateXpProgress();
        this.loadUserProgress(user.id);
      }
    });

    // Charger toutes les leçons
    this.lessonService.getAllLessons().subscribe({
      next: (lessons) => {
        this.lessons = lessons;
        this.recentLessons = lessons.slice(0, 6);
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading lessons:', err);
        this.loading = false;
      }
    });
  }

  loadUserProgress(userId: number): void {
    // Charger la progression
    this.progressService.getUserProgress(userId).subscribe({
      next: (progress) => {
        this.userProgress = progress;
      },
      error: (err) => console.error('Error loading progress:', err)
    });

    // Charger le nombre de leçons complétées
    this.progressService.getCompletedLessonsCount(userId).subscribe({
      next: (count) => {
        this.completedLessonsCount = count;
      },
      error: (err) => console.error('Error loading completed count:', err)
    });
  }

  calculateXpProgress(): void {
    if (!this.currentUser) return;

    const currentLevel = this.currentUser.level;
    const currentXp = this.currentUser.totalXp;

    // 100 XP par niveau
    const xpForCurrentLevel = (currentLevel - 1) * 100;
    this.nextLevelXp = currentLevel * 100;

    const xpInCurrentLevel = currentXp - xpForCurrentLevel;
    this.xpProgress = (xpInCurrentLevel / 100) * 100;
  }

  startLesson(lesson: Lesson): void {
    if (!this.currentUser) return;

    this.progressService.startLesson(this.currentUser.id, lesson.id).subscribe({
      next: () => {
        this.router.navigate(['/learning/lesson', lesson.id]);
      },
      error: (err) => console.error('Error starting lesson:', err)
    });
  }

  getDifficultyColor(difficulty: string): string {
    const colors: { [key: string]: string } = {
      'BEGINNER': '#4caf50',
      'INTERMEDIATE': '#ff9800',
      'ADVANCED': '#f44336',
      'EXPERT': '#9c27b0'
    };
    return colors[difficulty] || '#999';
  }

  getStatusBadgeClass(status: string): string {
    const classes: { [key: string]: string } = {
      'NOT_STARTED': 'status-new',
      'IN_PROGRESS': 'status-progress',
      'COMPLETED': 'status-completed',
      'MASTERED': 'status-mastered'
    };
    return classes[status] || 'status-new';
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }
}
