package com.angularquest.backend.controller;

import com.angularquest.backend.model.entity.Exercise;
import com.angularquest.backend.service.ExerciseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/exercises")
@CrossOrigin(origins = "http://localhost:4200")
public class ExerciseController {
    
    @Autowired
    private ExerciseService exerciseService;
    
    @GetMapping("/lesson/{lessonId}")
    public ResponseEntity<List<Exercise>> getExercisesByLesson(@PathVariable Long lessonId) {
        List<Exercise> exercises = exerciseService.getExercisesByLesson(lessonId);
        return ResponseEntity.ok(exercises);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Exercise> getExerciseById(@PathVariable Long id) {
        Exercise exercise = exerciseService.getExerciseById(id);
        return ResponseEntity.ok(exercise);
    }
    
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Exercise> createExercise(@RequestBody Exercise exercise) {
        Exercise createdExercise = exerciseService.createExercise(exercise);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdExercise);
    }
    
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Exercise> updateExercise(@PathVariable Long id, @RequestBody Exercise exerciseDetails) {
        Exercise updatedExercise = exerciseService.updateExercise(id, exerciseDetails);
        return ResponseEntity.ok(updatedExercise);
    }
    
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteExercise(@PathVariable Long id) {
        exerciseService.deleteExercise(id);
        return ResponseEntity.noContent().build();
    }
    
    @PostMapping("/{id}/validate")
    public ResponseEntity<Map<String, Object>> validateAnswer(
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {
        String userAnswer = request.get("answer");
        
        if (userAnswer == null) {
            return ResponseEntity.badRequest().body(Map.of(
                "correct", false,
                "message", "Answer field is required"
            ));
        }
        
        boolean isCorrect = exerciseService.validateAnswer(id, userAnswer);
        
        return ResponseEntity.ok(Map.of(
            "correct", isCorrect,
            "message", isCorrect ? "Correct answer!" : "Incorrect answer. Try again."
        ));
    }
}
