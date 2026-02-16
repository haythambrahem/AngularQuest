import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { AdminService, AdminStats } from '../../../core/services/admin';
import { Lesson } from '../../../core/models/lesson.model';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.scss',
})
export class AdminDashboardComponent implements OnInit, OnDestroy {
  lessons: Lesson[] = [];
  stats: AdminStats | null = null;
  loading = true;

  private destroy$ = new Subject<void>();

  constructor(
    private adminService: AdminService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadData(): void {
    this.loading = true;

    this.adminService.getAdminStats()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (stats) => {
          this.stats = stats;
        },
        error: (err) => console.error('Error loading stats:', err)
      });

    this.adminService.getAllLessons()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (lessons) => {
          this.lessons = lessons;
          this.loading = false;
        },
        error: (err) => {
          console.error('Error loading lessons:', err);
          this.loading = false;
        }
      });
  }

  createNewLesson(): void {
    this.router.navigate(['/admin/lesson/new']);
  }

  editLesson(lesson: Lesson): void {
    this.router.navigate(['/admin/lesson', lesson.id]);
  }

  deleteLesson(lesson: Lesson): void {
    if (confirm(`Are you sure you want to delete "${lesson.title}"?`)) {
      this.adminService.deleteLesson(lesson.id)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => {
            this.loadData();
          },
          error: (err) => console.error('Error deleting lesson:', err)
        });
    }
  }

  togglePublish(lesson: Lesson): void {
    this.adminService.togglePublish(lesson.id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.loadData();
        },
        error: (err) => console.error('Error toggling publish:', err)
      });
  }

  duplicateLesson(lesson: Lesson): void {
    this.adminService.duplicateLesson(lesson.id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.loadData();
        },
        error: (err) => console.error('Error duplicating lesson:', err)
      });
  }
}
