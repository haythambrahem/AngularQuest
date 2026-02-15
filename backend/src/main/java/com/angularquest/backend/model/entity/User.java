package com.angularquest.backend.model.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class User {
    
    public enum Role {
        USER, ADMIN
    }
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(unique = true, nullable = false)
    private String username;
    
    @Column(unique = true, nullable = false)
    private String email;
    
    @Column(nullable = false)
    private String password;
    
    private String firstName;
    
    private String lastName;
    
    private String avatar;
    
    @Enumerated(EnumType.STRING)
    private Role role = Role.USER;
    
    private Boolean isActive = true;
    
    private Integer level = 1;
    
    private Integer totalXp = 0;
    
    private Integer currentStreak = 0;
    
    private Integer longestStreak = 0;
    
    private Integer hearts = 5;
    
    @Column(updatable = false)
    private LocalDateTime createdAt;
    
    private LocalDateTime lastLoginAt;
    
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }
}
