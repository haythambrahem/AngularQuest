import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Progress } from '../models/progress.model';

@Injectable({
  providedIn: 'root'
})
export class ProgressService {
  private readonly API_URL = '/api/progress';

  constructor(private http: HttpClient) {}

  startLesson(userId: number, lessonId: number): Observable<Progress> {
    return this.http.post<Progress>(`${this.API_URL}/start`, { userId, lessonId });
  }

  updateProgress(userId: number, lessonId: number, correctAnswers: number): Observable<Progress> {
    return this.http.put<Progress>(`${this.API_URL}/update`, { userId, lessonId, correctAnswers });
  }

  getUserProgress(userId: number): Observable<Progress[]> {
    return this.http.get<Progress[]>(`${this.API_URL}/user/${userId}`);
  }

  getUserLessonProgress(userId: number, lessonId: number): Observable<Progress> {
    return this.http.get<Progress>(`${this.API_URL}/user/${userId}/lesson/${lessonId}`);
  }

  getCompletedLessonsCount(userId: number): Observable<number> {
    return this.http.get<number>(`${this.API_URL}/user/${userId}/completed/count`);
  }
}
