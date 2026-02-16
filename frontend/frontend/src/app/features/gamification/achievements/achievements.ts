import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject, takeUntil, forkJoin } from 'rxjs';
import { GamificationService } from '../../../core/services/gamification';
import { AuthService } from '../../../core/services/auth';
import { Achievement, AchievementTier } from '../../../core/models/achievement.model';

@Component({
  selector: 'app-achievements',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './achievements.html',
  styleUrl: './achievements.scss',
})
export class Achievements implements OnInit, OnDestroy {
  allAchievements: Achievement[] = [];
  userAchievements: Achievement[] = [];
  loading = true;
  error: string | null = null;

  private destroy$ = new Subject<void>();

  constructor(
    private gamificationService: GamificationService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadAchievements();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadAchievements(): void {
    this.loading = true;
    this.error = null;

    const currentUser = this.authService.getCurrentUser();

    if (!currentUser) {
      this.gamificationService.getAllAchievements()
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (achievements) => {
            this.allAchievements = achievements;
            this.loading = false;
          },
          error: (err) => {
            console.error('Error loading achievements:', err);
            this.error = 'Failed to load achievements.';
            this.loading = false;
          }
        });
      return;
    }

    forkJoin({
      all: this.gamificationService.getAllAchievements(),
      user: this.gamificationService.getUserAchievements(currentUser.id)
    })
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (result) => {
          this.userAchievements = result.user;
          const userAchievementIds = new Set(result.user.map(a => a.id));

          this.allAchievements = result.all.map(achievement => ({
            ...achievement,
            isUnlocked: userAchievementIds.has(achievement.id)
          }));

          this.loading = false;
        },
        error: (err) => {
          console.error('Error loading achievements:', err);
          this.error = 'Failed to load achievements.';
          this.loading = false;
        }
      });
  }

  getUnlockedCount(): number {
    return this.allAchievements.filter(a => a.isUnlocked).length;
  }

  getTierColor(tier: AchievementTier | string): string {
    const colors: { [key: string]: string } = {
      'BRONZE': '#CD7F32',
      'SILVER': '#C0C0C0',
      'GOLD': '#FFD700',
      'PLATINUM': '#E5E4E2',
      'DIAMOND': '#B9F2FF'
    };
    return colors[tier] || '#999';
  }

  getTierEmoji(tier: AchievementTier | string): string {
    const emojis: { [key: string]: string } = {
      'BRONZE': '🥉',
      'SILVER': '🥈',
      'GOLD': '🥇',
      'PLATINUM': '💎',
      'DIAMOND': '👑'
    };
    return emojis[tier] || '🏅';
  }
}
