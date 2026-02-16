import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Lesson } from '../models/lesson.model';
import { Exercise } from '../models/exercise.model';

export interface AdminStats {
  totalLessons: number;
  publishedLessons: number;
  totalExercises: number;
}

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private readonly API_URL = '/api/admin';

  constructor(private http: HttpClient) {}

  // ==================== LESSONS ====================

  getAllLessons(): Observable<Lesson[]> {
    return this.http.get<Lesson[]>(`${this.API_URL}/lessons`);
  }

  createLesson(lesson: Partial<Lesson>): Observable<Lesson> {
    return this.http.post<Lesson>(`${this.API_URL}/lessons`, lesson);
  }

  updateLesson(id: number, lesson: Partial<Lesson>): Observable<Lesson> {
    return this.http.put<Lesson>(`${this.API_URL}/lessons/${id}`, lesson);
  }

  deleteLesson(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/lessons/${id}`);
  }

  togglePublish(id: number): Observable<Lesson> {
    return this.http.post<Lesson>(`${this.API_URL}/lessons/${id}/toggle-publish`, {});
  }

  duplicateLesson(id: number): Observable<Lesson> {
    return this.http.post<Lesson>(`${this.API_URL}/lessons/${id}/duplicate`, {});
  }

  reorderLessons(lessonIds: number[]): Observable<void> {
    return this.http.post<void>(`${this.API_URL}/lessons/reorder`, { lessonIds });
  }

  // ==================== EXERCISES ====================

  createExercise(lessonId: number, exercise: Partial<Exercise>): Observable<Exercise> {
    return this.http.post<Exercise>(`${this.API_URL}/lessons/${lessonId}/exercises`, exercise);
  }

  updateExercise(id: number, exercise: Partial<Exercise>): Observable<Exercise> {
    return this.http.put<Exercise>(`${this.API_URL}/exercises/${id}`, exercise);
  }

  reorderExercises(lessonId: number, exerciseIds: number[]): Observable<void> {
    return this.http.post<void>(`${this.API_URL}/lessons/${lessonId}/exercises/reorder`, { exerciseIds });
  }

  // ==================== STATISTICS ====================

  getAdminStats(): Observable<AdminStats> {
    return this.http.get<AdminStats>(`${this.API_URL}/stats`);
  }
}
