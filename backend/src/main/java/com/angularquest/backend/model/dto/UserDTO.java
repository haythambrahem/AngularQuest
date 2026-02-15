package com.angularquest.backend.model.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserDTO {
    private Long id;
    private String username;
    private String email;
    private String firstName;
    private String lastName;
    private String avatar;
    private Integer level;
    private Integer totalXp;
    private Integer currentStreak;
    private Integer longestStreak;
    private Integer hearts;
    private String role;
    private LocalDateTime createdAt;
    private LocalDateTime lastLoginAt;
}
