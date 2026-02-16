import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Exercise } from '../models/exercise.model';

@Injectable({
  providedIn: 'root'
})
export class ExerciseService {
  private readonly API_URL = '/api/exercises';

  constructor(private http: HttpClient) {}

  getExercisesByLesson(lessonId: number): Observable<Exercise[]> {
    return this.http.get<Exercise[]>(`${this.API_URL}/lesson/${lessonId}`);
  }

  getExerciseById(id: number): Observable<Exercise> {
    return this.http.get<Exercise>(`${this.API_URL}/${id}`);
  }

  createExercise(exercise: Partial<Exercise>): Observable<Exercise> {
    return this.http.post<Exercise>(this.API_URL, exercise);
  }

  updateExercise(id: number, exercise: Partial<Exercise>): Observable<Exercise> {
    return this.http.put<Exercise>(`${this.API_URL}/${id}`, exercise);
  }

  deleteExercise(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }

  validateAnswer(exerciseId: number, answer: string): Observable<{ correct: boolean; message: string }> {
    return this.http.post<{ correct: boolean; message: string }>(
      `${this.API_URL}/${exerciseId}/validate`,
      { answer }
    );
  }
}
