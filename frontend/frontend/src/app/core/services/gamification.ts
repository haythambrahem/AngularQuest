import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Achievement } from '../models/achievement.model';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class GamificationService {
  private readonly API_URL = '/api/gamification';

  constructor(private http: HttpClient) {}

  getAllAchievements(): Observable<Achievement[]> {
    return this.http.get<Achievement[]>(`${this.API_URL}/achievements`);
  }

  getUserAchievements(userId: number): Observable<Achievement[]> {
    return this.http.get<Achievement[]>(`${this.API_URL}/achievements/user/${userId}`);
  }

  checkAndAwardAchievements(userId: number): Observable<void> {
    return this.http.post<void>(`${this.API_URL}/check-achievements/${userId}`, null);
  }

  getLeaderboard(limit: number = 10): Observable<User[]> {
    const params = new HttpParams().set('limit', limit.toString());
    return this.http.get<User[]>(`${this.API_URL}/leaderboard`, { params });
  }
}
