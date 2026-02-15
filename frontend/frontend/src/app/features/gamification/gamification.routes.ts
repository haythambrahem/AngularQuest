import { Routes } from '@angular/router';
import { Leaderboard } from './leaderboard/leaderboard';
import { Achievements } from './achievements/achievements';

export const GAMIFICATION_ROUTES: Routes = [
  {
    path: '',
    redirectTo: 'leaderboard',
    pathMatch: 'full'
  },
  {
    path: 'leaderboard',
    component: Leaderboard
  },
  {
    path: 'achievements',
    component: Achievements
  }
];
