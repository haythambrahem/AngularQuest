import { Routes } from '@angular/router';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard';
import { LessonEditorComponent } from './lesson-editor/lesson-editor';
import { ExerciseEditorComponent } from './exercise-editor/exercise-editor';

export const ADMIN_ROUTES: Routes = [
  { path: '', component: AdminDashboardComponent },
  { path: 'lesson/new', component: LessonEditorComponent },
  { path: 'lesson/:id', component: LessonEditorComponent },
  { path: 'lesson/:lessonId/exercise/new', component: ExerciseEditorComponent },
  { path: 'lesson/:lessonId/exercise/:id', component: ExerciseEditorComponent }
];
