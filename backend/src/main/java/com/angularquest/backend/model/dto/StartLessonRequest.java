package com.angularquest.backend.model.dto;

import jakarta.validation.constraints.NotNull;

public class StartLessonRequest {
    
    @NotNull(message = "User ID is required")
    private Long userId;
    
    @NotNull(message = "Lesson ID is required")
    private Long lessonId;
    
    public StartLessonRequest() {}
    
    public StartLessonRequest(Long userId, Long lessonId) {
        this.userId = userId;
        this.lessonId = lessonId;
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
}
