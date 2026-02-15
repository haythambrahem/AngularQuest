package com.angularquest.backend.controller;

import com.angularquest.backend.model.dto.ProgressDTO;
import com.angularquest.backend.model.dto.StartLessonRequest;
import com.angularquest.backend.model.dto.UpdateProgressRequest;
import com.angularquest.backend.service.ProgressService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/progress")
@CrossOrigin(origins = "http://localhost:4200")
public class ProgressController {
    
    @Autowired
    private ProgressService progressService;
    
    @PostMapping("/start")
    public ResponseEntity<ProgressDTO> startLesson(@Valid @RequestBody StartLessonRequest request) {
        ProgressDTO progress = progressService.startLesson(request.getUserId(), request.getLessonId());
        return ResponseEntity.ok(progress);
    }
    
    @PutMapping("/update")
    public ResponseEntity<ProgressDTO> updateProgress(@Valid @RequestBody UpdateProgressRequest request) {
        ProgressDTO progress = progressService.updateProgress(
            request.getUserId(), 
            request.getLessonId(), 
            request.getCorrectAnswers()
        );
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
