import { Routes } from '@angular/router';
import { LessonView } from './lesson-view/lesson-view';

export const LEARNING_ROUTES: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'lesson/:id', component: LessonView }
];
