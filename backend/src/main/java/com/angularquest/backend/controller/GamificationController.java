package com.angularquest.backend.controller;

import com.angularquest.backend.model.dto.AchievementDTO;
import com.angularquest.backend.model.dto.UserDTO;
import com.angularquest.backend.service.GamificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Set;

@RestController
@RequestMapping("/api/gamification")
@CrossOrigin(origins = "http://localhost:4200")
public class GamificationController {
    
    @Autowired
    private GamificationService gamificationService;
    
    @GetMapping("/achievements")
    public ResponseEntity<List<AchievementDTO>> getAllAchievements() {
        List<AchievementDTO> achievements = gamificationService.getAllAchievements();
        return ResponseEntity.ok(achievements);
    }
    
    @GetMapping("/achievements/user/{userId}")
    public ResponseEntity<Set<AchievementDTO>> getUserAchievements(@PathVariable Long userId) {
        Set<AchievementDTO> achievements = gamificationService.getUserAchievements(userId);
        return ResponseEntity.ok(achievements);
    }
    
    @PostMapping("/check-achievements/{userId}")
    public ResponseEntity<Void> checkAndAwardAchievements(@PathVariable Long userId) {
        gamificationService.checkAndAwardAchievements(userId);
        return ResponseEntity.ok().build();
    }
    
    @GetMapping("/leaderboard")
    public ResponseEntity<List<UserDTO>> getLeaderboard(@RequestParam(defaultValue = "10") int limit) {
        List<UserDTO> leaderboard = gamificationService.getLeaderboard(limit);
        return ResponseEntity.ok(leaderboard);
    }
}
