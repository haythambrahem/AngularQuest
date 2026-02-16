package com.angularquest.backend.service;

import com.angularquest.backend.model.dto.AchievementDTO;
import com.angularquest.backend.model.dto.UserDTO;
import com.angularquest.backend.model.entity.Achievement;
import com.angularquest.backend.model.entity.User;
import com.angularquest.backend.repository.AchievementRepository;
import com.angularquest.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@Transactional
public class GamificationService {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private AchievementRepository achievementRepository;
    
    public void checkAndAwardAchievements(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        // Vérifier First Lesson
        if (!hasAchievement(user, "FIRST_LESSON")) {
            if (user.getTotalXp() >= 50) {
                awardAchievement(user, "FIRST_LESSON");
            }
        }
        
        // Vérifier Week Streak
        if (!hasAchievement(user, "STREAK_7")) {
            if (user.getCurrentStreak() >= 7) {
                awardAchievement(user, "STREAK_7");
            }
        }
        
        // Vérifier Perfect Score
        // Logique à implémenter selon vos besoins
    }
    
    private boolean hasAchievement(User user, String code) {
        return user.getAchievements().stream()
                .anyMatch(a -> a.getCode().equals(code));
    }
    
    private void awardAchievement(User user, String code) {
        Achievement achievement = achievementRepository.findByCode(code)
                .orElseThrow(() -> new RuntimeException("Achievement not found: " + code));
        
        user.getAchievements().add(achievement);
        user.setTotalXp(user.getTotalXp() + achievement.getPoints());
        
        // Recalculer le niveau
        int newLevel = (user.getTotalXp() / 100) + 1;
        user.setLevel(newLevel);
        
        userRepository.save(user);
        
        System.out.println("🏆 Achievement unlocked: " + achievement.getTitle() + " for user " + user.getUsername());
    }
    
    public List<AchievementDTO> getAllAchievements() {
        return achievementRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public Set<AchievementDTO> getUserAchievements(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return user.getAchievements().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toSet());
    }
    
    public List<UserDTO> getLeaderboard(int limit) {
        List<User> users = userRepository.findAll();
        return users.stream()
                .sorted((a, b) -> Integer.compare(b.getTotalXp(), a.getTotalXp()))
                .limit(limit)
                .map(this::convertUserToDTO)
                .collect(Collectors.toList());
    }
    
    private AchievementDTO convertToDTO(Achievement achievement) {
        AchievementDTO dto = new AchievementDTO();
        dto.setId(achievement.getId());
        dto.setCode(achievement.getCode());
        dto.setTitle(achievement.getTitle());
        dto.setDescription(achievement.getDescription());
        dto.setIconUrl(achievement.getIconUrl());
        dto.setTier(achievement.getTier().name());
        dto.setPoints(achievement.getPoints());
        dto.setIsSecret(achievement.getIsSecret());
        dto.setCreatedAt(achievement.getCreatedAt());
        return dto;
    }
    
    private UserDTO convertUserToDTO(User user) {
        UserDTO dto = new UserDTO();
        dto.setId(user.getId());
        dto.setUsername(user.getUsername());
        dto.setEmail(user.getEmail());
        dto.setFirstName(user.getFirstName());
        dto.setLastName(user.getLastName());
        dto.setAvatar(user.getAvatar());
        dto.setLevel(user.getLevel());
        dto.setTotalXp(user.getTotalXp());
        dto.setCurrentStreak(user.getCurrentStreak());
        dto.setLongestStreak(user.getLongestStreak());
        dto.setHearts(user.getHearts());
        dto.setRole(user.getRole().name());
        dto.setCreatedAt(user.getCreatedAt());
        dto.setLastLoginAt(user.getLastLoginAt());
        return dto;
    }
}
