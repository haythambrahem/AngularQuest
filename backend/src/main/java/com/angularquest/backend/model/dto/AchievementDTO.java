package com.angularquest.backend.model.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AchievementDTO {
    private Long id;
    private String code;
    private String title;
    private String description;
    private String iconUrl;
    private String tier;
    private Integer points;
    private Boolean isSecret;
    private LocalDateTime createdAt;
}
