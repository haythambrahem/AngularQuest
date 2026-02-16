package com.angularquest.backend.service;

import com.angularquest.backend.model.entity.Exercise;
import com.angularquest.backend.model.entity.Lesson;
import com.angularquest.backend.repository.ExerciseRepository;
import com.angularquest.backend.repository.LessonRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class AdminService {
    
    @Autowired
    private LessonRepository lessonRepository;
    
    @Autowired
    private ExerciseRepository exerciseRepository;
    
    // ==================== LESSON CRUD ====================
    
    public List<Lesson> getAllLessonsAdmin() {
        return lessonRepository.findAll();
    }
    
    public Lesson createLesson(Lesson lesson) {
        // Auto-increment order index
        List<Lesson> allLessons = lessonRepository.findAll();
        int maxOrder = allLessons.stream()
                .mapToInt(Lesson::getOrderIndex)
                .max()
                .orElse(0);
        
        if (lesson.getOrderIndex() == null || lesson.getOrderIndex() == 0) {
            lesson.setOrderIndex(maxOrder + 1);
        }
        
        return lessonRepository.save(lesson);
    }
    
    public Lesson updateLessonFull(Long id, Lesson lessonDetails) {
        Lesson lesson = lessonRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Lesson not found: " + id));
        
        lesson.setTitle(lessonDetails.getTitle());
        lesson.setDescription(lessonDetails.getDescription());
        lesson.setOrderIndex(lessonDetails.getOrderIndex());
        lesson.setDifficulty(lessonDetails.getDifficulty());
        lesson.setCategory(lessonDetails.getCategory());
        lesson.setXpReward(lessonDetails.getXpReward());
        lesson.setEstimatedMinutes(lessonDetails.getEstimatedMinutes());
        lesson.setIsPublished(lessonDetails.getIsPublished());
        lesson.setTheory(lessonDetails.getTheory());
        lesson.setVideoUrl(lessonDetails.getVideoUrl());
        lesson.setThumbnailUrl(lessonDetails.getThumbnailUrl());
        
        return lessonRepository.save(lesson);
    }
    
    public void deleteLesson(Long id) {
        Lesson lesson = lessonRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Lesson not found: " + id));
        
        // Delete all related exercises
        exerciseRepository.deleteAll(lesson.getExercises());
        
        // Delete the lesson
        lessonRepository.delete(lesson);
    }
    
    public Lesson togglePublish(Long id) {
        Lesson lesson = lessonRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Lesson not found: " + id));
        
        lesson.setIsPublished(!lesson.getIsPublished());
        return lessonRepository.save(lesson);
    }
    
    public Lesson duplicateLesson(Long id) {
        Lesson original = lessonRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Lesson not found: " + id));
        
        Lesson duplicate = new Lesson();
        duplicate.setTitle(original.getTitle() + " (Copy)");
        duplicate.setDescription(original.getDescription());
        duplicate.setOrderIndex(original.getOrderIndex() + 1);
        duplicate.setDifficulty(original.getDifficulty());
        duplicate.setCategory(original.getCategory());
        duplicate.setXpReward(original.getXpReward());
        duplicate.setEstimatedMinutes(original.getEstimatedMinutes());
        duplicate.setIsPublished(false);
        duplicate.setTheory(original.getTheory());
        duplicate.setVideoUrl(original.getVideoUrl());
        duplicate.setThumbnailUrl(original.getThumbnailUrl());
        
        Lesson savedLesson = lessonRepository.save(duplicate);
        
        // Duplicate the exercises
        for (Exercise originalExercise : original.getExercises()) {
            Exercise duplicateExercise = new Exercise();
            duplicateExercise.setLesson(savedLesson);
            duplicateExercise.setTitle(originalExercise.getTitle());
            duplicateExercise.setDescription(originalExercise.getDescription());
            duplicateExercise.setOrderIndex(originalExercise.getOrderIndex());
            duplicateExercise.setType(originalExercise.getType());
            duplicateExercise.setQuestion(originalExercise.getQuestion());
            duplicateExercise.setStarterCode(originalExercise.getStarterCode());
            duplicateExercise.setSolution(originalExercise.getSolution());
            duplicateExercise.setTestCases(originalExercise.getTestCases());
            duplicateExercise.setHint(originalExercise.getHint());
            duplicateExercise.setPoints(originalExercise.getPoints());
            
            exerciseRepository.save(duplicateExercise);
        }
        
        return savedLesson;
    }
    
    public void reorderLessons(List<Long> lessonIds) {
        List<Lesson> lessonsToSave = new java.util.ArrayList<>();
        for (int i = 0; i < lessonIds.size(); i++) {
            final Long lessonId = lessonIds.get(i);
            Lesson lesson = lessonRepository.findById(lessonId)
                    .orElseThrow(() -> new RuntimeException("Lesson not found: " + lessonId));
            lesson.setOrderIndex(i + 1);
            lessonsToSave.add(lesson);
        }
        lessonRepository.saveAll(lessonsToSave);
    }
    
    // ==================== EXERCISE CRUD ====================
    
    public Exercise createExercise(Long lessonId, Exercise exercise) {
        Lesson lesson = lessonRepository.findById(lessonId)
                .orElseThrow(() -> new RuntimeException("Lesson not found: " + lessonId));
        
        exercise.setLesson(lesson);
        
        // Auto-increment order index
        List<Exercise> lessonExercises = exerciseRepository.findByLessonIdOrderByOrderIndexAsc(lessonId);
        int maxOrder = lessonExercises.stream()
                .mapToInt(Exercise::getOrderIndex)
                .max()
                .orElse(0);
        
        if (exercise.getOrderIndex() == null || exercise.getOrderIndex() == 0) {
            exercise.setOrderIndex(maxOrder + 1);
        }
        
        return exerciseRepository.save(exercise);
    }
    
    public Exercise updateExerciseFull(Long id, Exercise exerciseDetails) {
        Exercise exercise = exerciseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Exercise not found: " + id));
        
        exercise.setTitle(exerciseDetails.getTitle());
        exercise.setDescription(exerciseDetails.getDescription());
        exercise.setOrderIndex(exerciseDetails.getOrderIndex());
        exercise.setType(exerciseDetails.getType());
        exercise.setQuestion(exerciseDetails.getQuestion());
        exercise.setStarterCode(exerciseDetails.getStarterCode());
        exercise.setSolution(exerciseDetails.getSolution());
        exercise.setTestCases(exerciseDetails.getTestCases());
        exercise.setHint(exerciseDetails.getHint());
        exercise.setPoints(exerciseDetails.getPoints());
        
        return exerciseRepository.save(exercise);
    }
    
    public void reorderExercises(Long lessonId, List<Long> exerciseIds) {
        List<Exercise> exercisesToSave = new java.util.ArrayList<>();
        for (int i = 0; i < exerciseIds.size(); i++) {
            final Long exerciseId = exerciseIds.get(i);
            Exercise exercise = exerciseRepository.findById(exerciseId)
                    .orElseThrow(() -> new RuntimeException("Exercise not found: " + exerciseId));
            exercise.setOrderIndex(i + 1);
            exercisesToSave.add(exercise);
        }
        exerciseRepository.saveAll(exercisesToSave);
    }
    
    // ==================== STATISTICS ====================
    
    public AdminStats getAdminStats() {
        AdminStats stats = new AdminStats();
        stats.setTotalLessons(lessonRepository.count());
        stats.setPublishedLessons(lessonRepository.countByIsPublishedTrue());
        stats.setTotalExercises(exerciseRepository.count());
        
        return stats;
    }
    
    // Inner class for stats
    public static class AdminStats {
        private long totalLessons;
        private long publishedLessons;
        private long totalExercises;
        
        public long getTotalLessons() { return totalLessons; }
        public void setTotalLessons(long totalLessons) { this.totalLessons = totalLessons; }
        
        public long getPublishedLessons() { return publishedLessons; }
        public void setPublishedLessons(long publishedLessons) { this.publishedLessons = publishedLessons; }
        
        public long getTotalExercises() { return totalExercises; }
        public void setTotalExercises(long totalExercises) { this.totalExercises = totalExercises; }
    }
}
