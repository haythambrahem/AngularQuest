package com.angularquest.backend.model.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProgressDTO {
    private Long id;
    private Long userId;
    private Long lessonId;
    private String status;
    private Integer attemptCount;
    private Integer correctAnswers;
    private Integer totalQuestions;
    private Integer xpEarned;
    private Double completionPercentage;
    private LocalDateTime startedAt;
    private LocalDateTime completedAt;
}
