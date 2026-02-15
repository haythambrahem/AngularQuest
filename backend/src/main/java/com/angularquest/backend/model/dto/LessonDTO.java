package com.angularquest.backend.model.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class LessonDTO {
    private Long id;
    private String title;
    private String description;
    private Integer orderIndex;
    private String difficulty;
    private String category;
    private Integer xpReward;
    private Integer estimatedMinutes;
    private Boolean isPublished;
    private String thumbnailUrl;
    private LocalDateTime createdAt;
    private Integer exerciseCount;
    private String userStatus; // NOT_STARTED, IN_PROGRESS, COMPLETED
}
