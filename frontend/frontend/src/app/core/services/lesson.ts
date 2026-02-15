import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Lesson } from '../models/lesson.model';

@Injectable({
  providedIn: 'root'
})
export class LessonService {
  private readonly API_URL = '/api/lessons';

  constructor(private http: HttpClient) {}

  getAllLessons(): Observable<Lesson[]> {
    return this.http.get<Lesson[]>(this.API_URL);
  }

  getLessonById(id: number): Observable<Lesson> {
    return this.http.get<Lesson>(`${this.API_URL}/${id}`);
  }

  getLessonsByCategory(category: string): Observable<Lesson[]> {
    return this.http.get<Lesson[]>(`${this.API_URL}/category/${category}`);
  }

  getLessonsByDifficulty(difficulty: string): Observable<Lesson[]> {
    return this.http.get<Lesson[]>(`${this.API_URL}/difficulty/${difficulty}`);
  }

  createLesson(lesson: Partial<Lesson>): Observable<Lesson> {
    return this.http.post<Lesson>(this.API_URL, lesson);
  }

  updateLesson(id: number, lesson: Partial<Lesson>): Observable<Lesson> {
    return this.http.put<Lesson>(`${this.API_URL}/${id}`, lesson);
  }

  deleteLesson(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }
}
