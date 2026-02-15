package com.angularquest.backend.model.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public class UpdateProgressRequest {
    
    @NotNull(message = "User ID is required")
    private Long userId;
    
    @NotNull(message = "Lesson ID is required")
    private Long lessonId;
    
    @NotNull(message = "Correct answers count is required")
    @Min(value = 0, message = "Correct answers must be non-negative")
    private Integer correctAnswers;
    
    public UpdateProgressRequest() {}
    
    public UpdateProgressRequest(Long userId, Long lessonId, Integer correctAnswers) {
        this.userId = userId;
        this.lessonId = lessonId;
        this.correctAnswers = correctAnswers;
    }
    
    public Long getUserId() {
        return userId;
    }
    
    public void setUserId(Long userId) {
        this.userId = userId;
    }
    
    public Long getLessonId() {
        return lessonId;
    }
    
    public void setLessonId(Long lessonId) {
        this.lessonId = lessonId;
    }
    
    public Integer getCorrectAnswers() {
        return correctAnswers;
    }
    
    public void setCorrectAnswers(Integer correctAnswers) {
        this.correctAnswers = correctAnswers;
    }
}
