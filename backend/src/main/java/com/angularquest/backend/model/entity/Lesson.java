package com.angularquest.backend.model.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "lessons")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Lesson {
    
    public enum Category {
        BASICS, COMPONENTS, DIRECTIVES, SERVICES, ROUTING, FORMS, HTTP, TESTING, ADVANCED
    }
    
    public enum Difficulty {
        BEGINNER, INTERMEDIATE, ADVANCED
    }
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String title;
    
    @Column(columnDefinition = "TEXT")
    private String description;
    
    private Integer orderIndex;
    
    @Enumerated(EnumType.STRING)
    private Difficulty difficulty = Difficulty.BEGINNER;
    
    @Enumerated(EnumType.STRING)
    private Category category;
    
    private Integer xpReward = 100;
    
    private Integer estimatedMinutes;
    
    private Boolean isPublished = false;
    
    private String thumbnailUrl;
    
    @Column(updatable = false)
    private LocalDateTime createdAt;
    
    @OneToMany(mappedBy = "lesson", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Exercise> exercises = new ArrayList<>();
    
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }
}
