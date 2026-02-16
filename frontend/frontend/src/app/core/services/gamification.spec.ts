import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';

import { GamificationService } from './gamification';
import { Achievement, AchievementTier } from '../models/achievement.model';
import { User } from '../models/user.model';

describe('GamificationService', () => {
  let service: GamificationService;
  let httpMock: HttpTestingController;

  const mockAchievement: Achievement = {
    id: 1,
    code: 'FIRST_LESSON',
    title: 'First Steps',
    description: 'Complete your first lesson',
    tier: AchievementTier.BRONZE,
    points: 10,
    isSecret: false,
    createdAt: '2024-01-01'
  };

  const mockUser: User = {
    id: 1,
    username: 'testuser',
    email: 'test@example.com',
    level: 1,
    totalXp: 0,
    currentStreak: 0,
    longestStreak: 0,
    hearts: 5,
    role: 'USER',
    createdAt: '2024-01-01'
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(GamificationService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get all achievements', () => {
    const mockAchievements = [mockAchievement, { ...mockAchievement, id: 2, code: 'TEN_LESSONS' }];

    service.getAllAchievements().subscribe(achievements => {
      expect(achievements).toEqual(mockAchievements);
    });

    const req = httpMock.expectOne('/api/gamification/achievements');
    expect(req.request.method).toBe('GET');
    req.flush(mockAchievements);
  });

  it('should get user achievements', () => {
    const mockAchievements = [mockAchievement];

    service.getUserAchievements(1).subscribe(achievements => {
      expect(achievements).toEqual(mockAchievements);
    });

    const req = httpMock.expectOne('/api/gamification/achievements/user/1');
    expect(req.request.method).toBe('GET');
    req.flush(mockAchievements);
  });

  it('should check and award achievements', () => {
    service.checkAndAwardAchievements(1).subscribe();

    const req = httpMock.expectOne('/api/gamification/check-achievements/1');
    expect(req.request.method).toBe('POST');
    req.flush(null);
  });

  it('should get leaderboard with default limit', () => {
    const mockLeaderboard = [mockUser, { ...mockUser, id: 2, username: 'user2' }];

    service.getLeaderboard().subscribe(leaderboard => {
      expect(leaderboard).toEqual(mockLeaderboard);
    });

    const req = httpMock.expectOne('/api/gamification/leaderboard?limit=10');
    expect(req.request.method).toBe('GET');
    req.flush(mockLeaderboard);
  });

  it('should get leaderboard with custom limit', () => {
    const mockLeaderboard = [mockUser];

    service.getLeaderboard(5).subscribe(leaderboard => {
      expect(leaderboard).toEqual(mockLeaderboard);
    });

    const req = httpMock.expectOne('/api/gamification/leaderboard?limit=5');
    expect(req.request.method).toBe('GET');
    req.flush(mockLeaderboard);
  });
});
