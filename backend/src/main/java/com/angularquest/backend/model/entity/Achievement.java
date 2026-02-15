package com.angularquest.backend.model.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "achievements")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Achievement {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(unique = true, nullable = false)
    private String code; // Ex: FIRST_LESSON, WEEK_STREAK, PERFECT_SCORE
    
    @Column(nullable = false)
    private String title;
    
    @Column(length = 500)
    private String description;
    
    private String iconUrl;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Tier tier = Tier.BRONZE;
    
    @Column(nullable = false)
    private Integer points = 100;
    
    @Column(nullable = false)
    private Boolean isSecret = false;
    
    @ManyToMany(mappedBy = "achievements")
    private Set<User> users = new HashSet<>();
    
    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;
    
    public enum Tier {
        BRONZE, SILVER, GOLD, PLATINUM, DIAMOND
    }
}
