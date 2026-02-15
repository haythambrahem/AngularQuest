# 🤖 GitHub Copilot - Guide de Développement AngularQuest

## 📋 Contexte du Projet

AngularQuest est une plateforme d'apprentissage interactive pour Angular, similaire à Duolingo.

### Stack Technique
- **Frontend**: Angular 18+ (Standalone Components)
- **Backend**: Spring Boot 3.2+ avec PostgreSQL
- **Authentification**: JWT
- **Editor**: Monaco Editor (TypeScript/Angular)

---

## 🎯 Patterns à Suivre

### 1. Components Standalone
```typescript
// ✅ TOUJOURS utiliser des standalone components
@Component({
  selector: 'app-example',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  // ...
})
```

### 2. Services avec Injection
```typescript
// ✅ Utiliser providedIn: 'root'
@Injectable({
  providedIn: 'root'
})
export class ExampleService {
  constructor(private http: HttpClient) {}
}
```

### 3. Gestion des Erreurs
```typescript
// ✅ TOUJOURS gérer les erreurs dans les subscriptions
this.service.getData().subscribe({
  next: (data) => this.handleData(data),
  error: (err) => this.handleError(err)
});
```

### 4. Reactive Forms
```typescript
// ✅ Préférer les Reactive Forms
this.form = this.fb.group({
  field: ['', [Validators.required]]
});
```

---

## 🚀 Prompts Utiles pour Copilot

### Créer un nouveau composant
```
// Create a standalone component for displaying lesson cards with:
// - Input for lesson data
// - Output for lesson selection
// - Progress bar showing completion percentage
// - Difficulty badge
// - XP reward display
```

### Créer un service
```
// Create a service for managing gamification features:
// - Track user XP and level
// - Award badges and achievements
// - Calculate streaks
// - Update leaderboard
```

### Créer une interface
```
// Create TypeScript interface for Exercise with:
// - id, lessonId, title, description
// - type (enum: CODE, MCQ, DRAG_DROP)
// - starterCode, solution, testCases
// - points and difficulty
```

---

## 🎨 Structure des Composants

### Template HTML
```html
<!-- Utiliser la structure suivante -->
<div class="component-container">
  <div class="component-header">
    <!-- Header content -->
  </div>
  
  <div class="component-body">
    <!-- Main content -->
  </div>
  
  <div class="component-footer">
    <!-- Footer/Actions -->
  </div>
</div>
```

### Styles SCSS
```scss
// Utiliser des variables et nesting
.component-container {
  $primary-color: #667eea;
  
  .component-header {
    background: $primary-color;
  }
}
```

---

## 🔐 Authentification

### Endpoints Backend
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion
- `GET /api/auth/check` - Vérifier le token

### Utilisation dans les Components
```typescript
// Login example
this.authService.login(credentials).subscribe({
  next: (response) => {
    // Token automatiquement sauvegardé
    this.router.navigate(['/dashboard']);
  },
  error: (err) => this.handleError(err)
});
```

---

## 📚 Endpoints API Disponibles

### Users
- GET `/api/users/me` - Utilisateur courant
- PUT `/api/users/{id}` - Modifier profil
- POST `/api/users/{id}/add-xp` - Ajouter XP

### Lessons
- GET `/api/lessons` - Toutes les leçons
- GET `/api/lessons/{id}` - Une leçon
- GET `/api/lessons/category/{category}` - Par catégorie

### Progress
- POST `/api/progress/start` - Commencer une leçon
- PUT `/api/progress/update` - Mettre à jour la progression
- GET `/api/progress/user/{userId}` - Progression utilisateur

---

## 🎮 Monaco Editor Integration
```typescript
// Utiliser le CodeEditorComponent
<app-code-editor
  [initialCode]="exercise.starterCode"
  [language]="'typescript'"
  (runCode)="onRunCode($event)"
  (codeChange)="onCodeChange($event)"
></app-code-editor>
```

---

## ✅ Checklist pour Nouveaux Components

- [ ] Standalone component
- [ ] Imports nécessaires (CommonModule, etc.)
- [ ] Gestion des erreurs
- [ ] Loading states
- [ ] Responsive design
- [ ] Accessibility (ARIA labels)
- [ ] TypeScript strict mode
- [ ] RxJS operators appropriés

---

## 🐛 Debugging Tips

### Console Logs
```typescript
// Dev only
if (!environment.production) {
  console.log('Debug info:', data);
}
```

### Error Handling
```typescript
catchError(err => {
  console.error('Service error:', err);
  return throwError(() => new Error(err.message));
})
```

---

## 📝 Conventions de Nommage

- **Components**: `lesson-card.component.ts`
- **Services**: `lesson.service.ts`
- **Models**: `lesson.model.ts`
- **Guards**: `auth.guard.ts`
- **Interceptors**: `jwt.interceptor.ts`

---

## 🎯 Prochaines Fonctionnalités

Utilise ces prompts pour développer les features suivantes:

1. **Dashboard avec statistiques**
```
Create a dashboard component showing:
- User progress chart (Chart.js)
- Current streak with flame icon
- XP progress bar to next level
- Recent lessons completed
- Achievements earned
```

2. **Lesson Player**
```
Create a lesson player component with:
- Navigation between exercises
- Code editor integration
- Real-time validation
- Progress tracking
- Hint system
```

3. **Leaderboard**
```
Create a leaderboard component showing:
- Top users by XP
- Filter by timeframe (daily, weekly, monthly)
- User rank highlight
- Achievement badges
```

---

Bon développement avec GitHub Copilot! 🚀
