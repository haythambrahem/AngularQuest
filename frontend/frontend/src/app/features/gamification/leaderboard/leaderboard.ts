import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { GamificationService } from '../../../core/services/gamification';
import { User } from '../../../core/models/user.model';

const DEFAULT_LEADERBOARD_SIZE = 10;

@Component({
  selector: 'app-leaderboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './leaderboard.html',
  styleUrl: './leaderboard.scss',
})
export class Leaderboard implements OnInit, OnDestroy {
  leaderboardUsers: User[] = [];
  loading = true;
  error: string | null = null;

  private destroy$ = new Subject<void>();

  constructor(private gamificationService: GamificationService) {}

  ngOnInit(): void {
    this.loadLeaderboard();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadLeaderboard(): void {
    this.loading = true;
    this.error = null;

    this.gamificationService.getLeaderboard(DEFAULT_LEADERBOARD_SIZE)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (users) => {
          this.leaderboardUsers = users;
          this.loading = false;
        },
        error: (err) => {
          console.error('Error loading leaderboard:', err);
          this.error = 'Failed to load leaderboard. Please try again.';
          this.loading = false;
        }
      });
  }

  getPodiumUsers(): User[] {
    return this.leaderboardUsers.slice(0, 3);
  }

  getRemainingUsers(): User[] {
    return this.leaderboardUsers.slice(3);
  }

  getMedalEmoji(position: number): string {
    const medals: { [key: number]: string } = {
      0: '🥇',
      1: '🥈',
      2: '🥉'
    };
    return medals[position] || `#${position + 1}`;
  }

  getPositionClass(position: number): string {
    const classes: { [key: number]: string } = {
      0: 'gold',
      1: 'silver',
      2: 'bronze'
    };
    return classes[position] || '';
  }
}
