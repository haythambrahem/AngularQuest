import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';

import { AdminService, AdminStats } from './admin';
import { Lesson, Difficulty, Category, LessonStatus } from '../models/lesson.model';
import { Exercise, ExerciseType } from '../models/exercise.model';

describe('AdminService', () => {
  let service: AdminService;
  let httpMock: HttpTestingController;

  const mockLesson: Lesson = {
    id: 1,
    title: 'Test Lesson',
    description: 'Test description',
    orderIndex: 1,
    difficulty: Difficulty.BEGINNER,
    category: Category.BASICS,
    xpReward: 100,
    estimatedMinutes: 30,
    isPublished: true,
    createdAt: '2024-01-01',
    exerciseCount: 5,
    userStatus: LessonStatus.NOT_STARTED
  };

  const mockExercise: Exercise = {
    id: 1,
    lessonId: 1,
    title: 'Test Exercise',
    description: 'Test exercise description',
    orderIndex: 1,
    type: ExerciseType.MULTIPLE_CHOICE,
    question: 'What is Angular?',
    solution: 'A framework',
    points: 10
  };

  const mockStats: AdminStats = {
    totalLessons: 10,
    publishedLessons: 8,
    totalExercises: 50
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(AdminService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  // ==================== LESSON TESTS ====================

  it('should get all lessons', () => {
    service.getAllLessons().subscribe(lessons => {
      expect(lessons.length).toBe(1);
      expect(lessons[0]).toEqual(mockLesson);
    });

    const req = httpMock.expectOne('/api/admin/lessons');
    expect(req.request.method).toBe('GET');
    req.flush([mockLesson]);
  });

  it('should create a lesson', () => {
    const newLesson: Partial<Lesson> = {
      title: 'New Lesson',
      description: 'New description',
      difficulty: Difficulty.BEGINNER,
      category: Category.BASICS
    };

    service.createLesson(newLesson).subscribe(lesson => {
      expect(lesson).toEqual(mockLesson);
    });

    const req = httpMock.expectOne('/api/admin/lessons');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(newLesson);
    req.flush(mockLesson);
  });

  it('should update a lesson', () => {
    const updatedLesson: Partial<Lesson> = {
      title: 'Updated Lesson'
    };

    service.updateLesson(1, updatedLesson).subscribe(lesson => {
      expect(lesson).toEqual(mockLesson);
    });

    const req = httpMock.expectOne('/api/admin/lessons/1');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(updatedLesson);
    req.flush(mockLesson);
  });

  it('should delete a lesson', () => {
    service.deleteLesson(1).subscribe();

    const req = httpMock.expectOne('/api/admin/lessons/1');
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });

  it('should toggle publish status', () => {
    service.togglePublish(1).subscribe(lesson => {
      expect(lesson).toEqual(mockLesson);
    });

    const req = httpMock.expectOne('/api/admin/lessons/1/toggle-publish');
    expect(req.request.method).toBe('POST');
    req.flush(mockLesson);
  });

  it('should duplicate a lesson', () => {
    service.duplicateLesson(1).subscribe(lesson => {
      expect(lesson).toEqual(mockLesson);
    });

    const req = httpMock.expectOne('/api/admin/lessons/1/duplicate');
    expect(req.request.method).toBe('POST');
    req.flush(mockLesson);
  });

  it('should reorder lessons', () => {
    const lessonIds = [3, 1, 2];

    service.reorderLessons(lessonIds).subscribe();

    const req = httpMock.expectOne('/api/admin/lessons/reorder');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ lessonIds });
    req.flush(null);
  });

  // ==================== EXERCISE TESTS ====================

  it('should create an exercise', () => {
    const newExercise: Partial<Exercise> = {
      title: 'New Exercise',
      type: ExerciseType.MULTIPLE_CHOICE
    };

    service.createExercise(1, newExercise).subscribe(exercise => {
      expect(exercise).toEqual(mockExercise);
    });

    const req = httpMock.expectOne('/api/admin/lessons/1/exercises');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(newExercise);
    req.flush(mockExercise);
  });

  it('should update an exercise', () => {
    const updatedExercise: Partial<Exercise> = {
      title: 'Updated Exercise'
    };

    service.updateExercise(1, updatedExercise).subscribe(exercise => {
      expect(exercise).toEqual(mockExercise);
    });

    const req = httpMock.expectOne('/api/admin/exercises/1');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(updatedExercise);
    req.flush(mockExercise);
  });

  it('should reorder exercises', () => {
    const exerciseIds = [3, 1, 2];

    service.reorderExercises(1, exerciseIds).subscribe();

    const req = httpMock.expectOne('/api/admin/lessons/1/exercises/reorder');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ exerciseIds });
    req.flush(null);
  });

  // ==================== STATISTICS TESTS ====================

  it('should get admin stats', () => {
    service.getAdminStats().subscribe(stats => {
      expect(stats).toEqual(mockStats);
    });

    const req = httpMock.expectOne('/api/admin/stats');
    expect(req.request.method).toBe('GET');
    req.flush(mockStats);
  });
});
