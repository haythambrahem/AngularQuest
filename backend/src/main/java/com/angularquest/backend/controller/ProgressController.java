package com.angularquest.backend.controller;

import com.angularquest.backend.model.dto.ProgressDTO;
import com.angularquest.backend.service.ProgressService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/progress")
@CrossOrigin(origins = "http://localhost:4200")
public class ProgressController {
    
    @Autowired
    private ProgressService progressService;
    
    @PostMapping("/start")
    public ResponseEntity<ProgressDTO> startLesson(@RequestBody Map<String, Long> request) {
        Long userId = request.get("userId");
        Long lessonId = request.get("lessonId");
        ProgressDTO progress = progressService.startLesson(userId, lessonId);
        return ResponseEntity.ok(progress);
    }
    
    @PutMapping("/update")
    public ResponseEntity<ProgressDTO> updateProgress(@RequestBody Map<String, Object> request) {
        Long userId = ((Number) request.get("userId")).longValue();
        Long lessonId = ((Number) request.get("lessonId")).longValue();
        Integer correctAnswers = ((Number) request.get("correctAnswers")).intValue();
        ProgressDTO progress = progressService.updateProgress(userId, lessonId, correctAnswers);
        return ResponseEntity.ok(progress);
    }
    
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<ProgressDTO>> getUserProgress(@PathVariable Long userId) {
        List<ProgressDTO> progressList = progressService.getUserProgress(userId);
        return ResponseEntity.ok(progressList);
    }
    
    @GetMapping("/user/{userId}/lesson/{lessonId}")
    public ResponseEntity<ProgressDTO> getUserLessonProgress(
            @PathVariable Long userId,
            @PathVariable Long lessonId) {
        ProgressDTO progress = progressService.getUserLessonProgress(userId, lessonId);
        if (progress == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(progress);
    }
    
    @GetMapping("/user/{userId}/completed/count")
    public ResponseEntity<Long> getCompletedLessonsCount(@PathVariable Long userId) {
        Long count = progressService.getCompletedLessonsCount(userId);
        return ResponseEntity.ok(count);
    }
}
