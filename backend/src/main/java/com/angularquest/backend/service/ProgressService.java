package com.angularquest.backend.service;

import com.angularquest.backend.model.dto.ProgressDTO;
import com.angularquest.backend.model.entity.Lesson;
import com.angularquest.backend.model.entity.Progress;
import com.angularquest.backend.model.entity.User;
import com.angularquest.backend.repository.LessonRepository;
import com.angularquest.backend.repository.ProgressRepository;
import com.angularquest.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class ProgressService {
    
    @Autowired
    private ProgressRepository progressRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private LessonRepository lessonRepository;
    
    @Autowired
    private UserService userService;
    
    public ProgressDTO startLesson(Long userId, Long lessonId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Lesson lesson = lessonRepository.findById(lessonId)
                .orElseThrow(() -> new RuntimeException("Lesson not found"));
        
        // Check if progress already exists
        Progress progress = progressRepository.findByUserIdAndLessonId(userId, lessonId)
                .orElse(new Progress());
        
        if (progress.getId() == null) {
            progress.setUser(user);
            progress.setLesson(lesson);
            progress.setStatus(Progress.Status.IN_PROGRESS);
            progress.setStartedAt(LocalDateTime.now());
            progress.setAttemptCount(1);
            progress.setTotalQuestions(lesson.getExercises().size());
        } else {
            progress.setAttemptCount(progress.getAttemptCount() + 1);
        }
        
        Progress savedProgress = progressRepository.save(progress);
        return convertToDTO(savedProgress);
    }
    
    public ProgressDTO updateProgress(Long userId, Long lessonId, Integer correctAnswers) {
        Progress progress = progressRepository.findByUserIdAndLessonId(userId, lessonId)
                .orElseThrow(() -> new RuntimeException("Progress not found"));
        
        progress.setCorrectAnswers(correctAnswers);
        
        // Calculate completion percentage
        double completionPercentage = 0.0;
        if (progress.getTotalQuestions() != null && progress.getTotalQuestions() > 0) {
            completionPercentage = (double) correctAnswers / progress.getTotalQuestions() * 100;
        }
        progress.setCompletionPercentage(completionPercentage);
        
        // Mark as completed if all questions are correct
        if (correctAnswers.equals(progress.getTotalQuestions())) {
            progress.setStatus(Progress.Status.COMPLETED);
            progress.setCompletedAt(LocalDateTime.now());
            
            // Add XP to the user
            Lesson lesson = progress.getLesson();
            progress.setXpEarned(lesson.getXpReward());
            userService.addXp(userId, lesson.getXpReward());
        }
        
        Progress savedProgress = progressRepository.save(progress);
        return convertToDTO(savedProgress);
    }
    
    public List<ProgressDTO> getUserProgress(Long userId) {
        List<Progress> progressList = progressRepository.findByUserIdOrderByUpdatedAtDesc(userId);
        return progressList.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public ProgressDTO getUserLessonProgress(Long userId, Long lessonId) {
        Progress progress = progressRepository.findByUserIdAndLessonId(userId, lessonId)
                .orElse(null);
        return progress != null ? convertToDTO(progress) : null;
    }
    
    public Long getCompletedLessonsCount(Long userId) {
        return progressRepository.countByUserIdAndStatus(userId, Progress.Status.COMPLETED);
    }
    
    private ProgressDTO convertToDTO(Progress progress) {
        ProgressDTO dto = new ProgressDTO();
        dto.setId(progress.getId());
        dto.setUserId(progress.getUser().getId());
        dto.setLessonId(progress.getLesson().getId());
        dto.setStatus(progress.getStatus().name());
        dto.setAttemptCount(progress.getAttemptCount());
        dto.setCorrectAnswers(progress.getCorrectAnswers());
        dto.setTotalQuestions(progress.getTotalQuestions());
        dto.setXpEarned(progress.getXpEarned());
        dto.setCompletionPercentage(progress.getCompletionPercentage());
        dto.setStartedAt(progress.getStartedAt());
        dto.setCompletedAt(progress.getCompletedAt());
        return dto;
    }
}
