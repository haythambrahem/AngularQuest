package com.angularquest.backend.service;

import com.angularquest.backend.model.entity.Exercise;
import com.angularquest.backend.repository.ExerciseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class ExerciseService {
    
    @Autowired
    private ExerciseRepository exerciseRepository;
    
    public List<Exercise> getExercisesByLesson(Long lessonId) {
        return exerciseRepository.findByLessonIdOrderByOrderIndexAsc(lessonId);
    }
    
    public Exercise getExerciseById(Long id) {
        return exerciseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Exercise not found with id: " + id));
    }
    
    public Exercise createExercise(Exercise exercise) {
        return exerciseRepository.save(exercise);
    }
    
    public Exercise updateExercise(Long id, Exercise exerciseDetails) {
        Exercise exercise = getExerciseById(id);
        
        if (exerciseDetails.getTitle() != null) exercise.setTitle(exerciseDetails.getTitle());
        if (exerciseDetails.getDescription() != null) exercise.setDescription(exerciseDetails.getDescription());
        if (exerciseDetails.getOrderIndex() != null) exercise.setOrderIndex(exerciseDetails.getOrderIndex());
        if (exerciseDetails.getType() != null) exercise.setType(exerciseDetails.getType());
        if (exerciseDetails.getQuestion() != null) exercise.setQuestion(exerciseDetails.getQuestion());
        if (exerciseDetails.getStarterCode() != null) exercise.setStarterCode(exerciseDetails.getStarterCode());
        if (exerciseDetails.getSolution() != null) exercise.setSolution(exerciseDetails.getSolution());
        if (exerciseDetails.getTestCases() != null) exercise.setTestCases(exerciseDetails.getTestCases());
        if (exerciseDetails.getHint() != null) exercise.setHint(exerciseDetails.getHint());
        if (exerciseDetails.getPoints() != null) exercise.setPoints(exerciseDetails.getPoints());
        
        return exerciseRepository.save(exercise);
    }
    
    public void deleteExercise(Long id) {
        // Verify exercise exists before deleting
        getExerciseById(id);
        exerciseRepository.deleteById(id);
    }
    
    public boolean validateAnswer(Long exerciseId, String userAnswer) {
        if (userAnswer == null) {
            throw new IllegalArgumentException("User answer cannot be null");
        }
        
        Exercise exercise = getExerciseById(exerciseId);
        String solution = exercise.getSolution();
        
        if (solution == null) {
            throw new RuntimeException("Exercise solution is not configured for exercise id: " + exerciseId);
        }
        
        String normalizedSolution = solution.trim().replaceAll("\\s+", " ");
        String normalizedAnswer = userAnswer.trim().replaceAll("\\s+", " ");
        
        // Simple comparison - to be improved as needed
        return normalizedSolution.equalsIgnoreCase(normalizedAnswer);
    }
}
