package com.angularquest.backend.controller;

import com.angularquest.backend.model.dto.LessonDTO;
import com.angularquest.backend.model.entity.Lesson;
import com.angularquest.backend.service.LessonService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/lessons")
@CrossOrigin(origins = "http://localhost:4200")
public class LessonController {
    
    @Autowired
    private LessonService lessonService;
    
    @GetMapping
    public ResponseEntity<List<LessonDTO>> getAllLessons() {
        Long userId = getCurrentUserId();
        List<LessonDTO> lessons = lessonService.getAllPublishedLessons(userId);
        return ResponseEntity.ok(lessons);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<LessonDTO> getLessonById(@PathVariable Long id) {
        Long userId = getCurrentUserId();
        LessonDTO lesson = lessonService.getLessonById(id, userId);
        return ResponseEntity.ok(lesson);
    }
    
    @GetMapping("/category/{category}")
    public ResponseEntity<List<LessonDTO>> getLessonsByCategory(@PathVariable String category) {
        Long userId = getCurrentUserId();
        Lesson.Category lessonCategory = Lesson.Category.valueOf(category.toUpperCase());
        List<LessonDTO> lessons = lessonService.getLessonsByCategory(lessonCategory, userId);
        return ResponseEntity.ok(lessons);
    }
    
    @GetMapping("/difficulty/{difficulty}")
    public ResponseEntity<List<LessonDTO>> getLessonsByDifficulty(@PathVariable String difficulty) {
        Long userId = getCurrentUserId();
        Lesson.Difficulty lessonDifficulty = Lesson.Difficulty.valueOf(difficulty.toUpperCase());
        List<LessonDTO> lessons = lessonService.getLessonsByDifficulty(lessonDifficulty, userId);
        return ResponseEntity.ok(lessons);
    }
    
    @PostMapping
    public ResponseEntity<LessonDTO> createLesson(@RequestBody LessonDTO lessonDTO) {
        LessonDTO createdLesson = lessonService.createLesson(lessonDTO);
        return ResponseEntity.ok(createdLesson);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<LessonDTO> updateLesson(@PathVariable Long id, @RequestBody LessonDTO lessonDTO) {
        LessonDTO updatedLesson = lessonService.updateLesson(id, lessonDTO);
        return ResponseEntity.ok(updatedLesson);
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteLesson(@PathVariable Long id) {
        lessonService.deleteLesson(id);
        return ResponseEntity.noContent().build();
    }
    
    private Long getCurrentUserId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.getPrincipal() instanceof com.angularquest.backend.model.entity.User) {
            return ((com.angularquest.backend.model.entity.User) authentication.getPrincipal()).getId();
        }
        return null;
    }
}
