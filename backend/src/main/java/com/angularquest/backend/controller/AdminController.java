package com.angularquest.backend.controller;

import com.angularquest.backend.model.entity.Exercise;
import com.angularquest.backend.model.entity.Lesson;
import com.angularquest.backend.service.AdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:4200")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {
    
    @Autowired
    private AdminService adminService;
    
    // ==================== LESSON ENDPOINTS ====================
    
    @GetMapping("/lessons")
    public ResponseEntity<List<Lesson>> getAllLessons() {
        List<Lesson> lessons = adminService.getAllLessonsAdmin();
        return ResponseEntity.ok(lessons);
    }
    
    @PostMapping("/lessons")
    public ResponseEntity<Lesson> createLesson(@RequestBody Lesson lesson) {
        Lesson createdLesson = adminService.createLesson(lesson);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdLesson);
    }
    
    @PutMapping("/lessons/{id}")
    public ResponseEntity<Lesson> updateLesson(@PathVariable Long id, @RequestBody Lesson lessonDetails) {
        Lesson updatedLesson = adminService.updateLessonFull(id, lessonDetails);
        return ResponseEntity.ok(updatedLesson);
    }
    
    @DeleteMapping("/lessons/{id}")
    public ResponseEntity<Void> deleteLesson(@PathVariable Long id) {
        adminService.deleteLesson(id);
        return ResponseEntity.noContent().build();
    }
    
    @PostMapping("/lessons/{id}/toggle-publish")
    public ResponseEntity<Lesson> togglePublish(@PathVariable Long id) {
        Lesson lesson = adminService.togglePublish(id);
        return ResponseEntity.ok(lesson);
    }
    
    @PostMapping("/lessons/{id}/duplicate")
    public ResponseEntity<Lesson> duplicateLesson(@PathVariable Long id) {
        Lesson duplicatedLesson = adminService.duplicateLesson(id);
        return ResponseEntity.status(HttpStatus.CREATED).body(duplicatedLesson);
    }
    
    @PostMapping("/lessons/reorder")
    public ResponseEntity<Void> reorderLessons(@RequestBody Map<String, List<Long>> request) {
        List<Long> lessonIds = request.get("lessonIds");
        if (lessonIds == null || lessonIds.isEmpty()) {
            return ResponseEntity.badRequest().build();
        }
        adminService.reorderLessons(lessonIds);
        return ResponseEntity.ok().build();
    }
    
    // ==================== EXERCISE ENDPOINTS ====================
    
    @PostMapping("/lessons/{lessonId}/exercises")
    public ResponseEntity<Exercise> createExercise(@PathVariable Long lessonId, @RequestBody Exercise exercise) {
        Exercise createdExercise = adminService.createExercise(lessonId, exercise);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdExercise);
    }
    
    @PutMapping("/exercises/{id}")
    public ResponseEntity<Exercise> updateExercise(@PathVariable Long id, @RequestBody Exercise exerciseDetails) {
        Exercise updatedExercise = adminService.updateExerciseFull(id, exerciseDetails);
        return ResponseEntity.ok(updatedExercise);
    }
    
    @PostMapping("/lessons/{lessonId}/exercises/reorder")
    public ResponseEntity<Void> reorderExercises(@PathVariable Long lessonId, @RequestBody Map<String, List<Long>> request) {
        List<Long> exerciseIds = request.get("exerciseIds");
        if (exerciseIds == null || exerciseIds.isEmpty()) {
            return ResponseEntity.badRequest().build();
        }
        adminService.reorderExercises(lessonId, exerciseIds);
        return ResponseEntity.ok().build();
    }
    
    // ==================== STATISTICS ENDPOINTS ====================
    
    @GetMapping("/stats")
    public ResponseEntity<AdminService.AdminStats> getAdminStats() {
        AdminService.AdminStats stats = adminService.getAdminStats();
        return ResponseEntity.ok(stats);
    }
}
