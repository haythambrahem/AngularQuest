package com.angularquest.backend.service;

import com.angularquest.backend.model.dto.LessonDTO;
import com.angularquest.backend.model.entity.Lesson;
import com.angularquest.backend.model.entity.Progress;
import com.angularquest.backend.repository.LessonRepository;
import com.angularquest.backend.repository.ProgressRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class LessonService {
    
    @Autowired
    private LessonRepository lessonRepository;
    
    @Autowired
    private ProgressRepository progressRepository;
    
    public List<LessonDTO> getAllPublishedLessons(Long userId) {
        List<Lesson> lessons = lessonRepository.findByIsPublishedTrueOrderByOrderIndexAsc();
        return lessons.stream()
                .map(lesson -> convertToDTO(lesson, userId))
                .collect(Collectors.toList());
    }
    
    public List<LessonDTO> getLessonsByCategory(Lesson.Category category, Long userId) {
        List<Lesson> lessons = lessonRepository.findByCategoryOrderByOrderIndexAsc(category);
        return lessons.stream()
                .map(lesson -> convertToDTO(lesson, userId))
                .collect(Collectors.toList());
    }
    
    public List<LessonDTO> getLessonsByDifficulty(Lesson.Difficulty difficulty, Long userId) {
        List<Lesson> lessons = lessonRepository.findByDifficultyOrderByOrderIndexAsc(difficulty);
        return lessons.stream()
                .map(lesson -> convertToDTO(lesson, userId))
                .collect(Collectors.toList());
    }
    
    public LessonDTO getLessonById(Long id, Long userId) {
        Lesson lesson = lessonRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Lesson not found with id: " + id));
        return convertToDTO(lesson, userId);
    }
    
    public LessonDTO createLesson(LessonDTO lessonDTO) {
        Lesson lesson = new Lesson();
        lesson.setTitle(lessonDTO.getTitle());
        lesson.setDescription(lessonDTO.getDescription());
        lesson.setOrderIndex(lessonDTO.getOrderIndex());
        lesson.setDifficulty(Lesson.Difficulty.valueOf(lessonDTO.getDifficulty()));
        lesson.setCategory(Lesson.Category.valueOf(lessonDTO.getCategory()));
        lesson.setXpReward(lessonDTO.getXpReward());
        lesson.setEstimatedMinutes(lessonDTO.getEstimatedMinutes());
        lesson.setIsPublished(false);
        
        Lesson savedLesson = lessonRepository.save(lesson);
        return convertToDTO(savedLesson, null);
    }
    
    public LessonDTO updateLesson(Long id, LessonDTO lessonDTO) {
        Lesson lesson = lessonRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Lesson not found with id: " + id));
        
        if (lessonDTO.getTitle() != null) lesson.setTitle(lessonDTO.getTitle());
        if (lessonDTO.getDescription() != null) lesson.setDescription(lessonDTO.getDescription());
        if (lessonDTO.getOrderIndex() != null) lesson.setOrderIndex(lessonDTO.getOrderIndex());
        if (lessonDTO.getDifficulty() != null) lesson.setDifficulty(Lesson.Difficulty.valueOf(lessonDTO.getDifficulty()));
        if (lessonDTO.getCategory() != null) lesson.setCategory(Lesson.Category.valueOf(lessonDTO.getCategory()));
        if (lessonDTO.getXpReward() != null) lesson.setXpReward(lessonDTO.getXpReward());
        if (lessonDTO.getEstimatedMinutes() != null) lesson.setEstimatedMinutes(lessonDTO.getEstimatedMinutes());
        if (lessonDTO.getIsPublished() != null) lesson.setIsPublished(lessonDTO.getIsPublished());
        
        Lesson updatedLesson = lessonRepository.save(lesson);
        return convertToDTO(updatedLesson, null);
    }
    
    public void deleteLesson(Long id) {
        lessonRepository.deleteById(id);
    }
    
    private LessonDTO convertToDTO(Lesson lesson, Long userId) {
        LessonDTO dto = new LessonDTO();
        dto.setId(lesson.getId());
        dto.setTitle(lesson.getTitle());
        dto.setDescription(lesson.getDescription());
        dto.setOrderIndex(lesson.getOrderIndex());
        dto.setDifficulty(lesson.getDifficulty().name());
        dto.setCategory(lesson.getCategory().name());
        dto.setXpReward(lesson.getXpReward());
        dto.setEstimatedMinutes(lesson.getEstimatedMinutes());
        dto.setIsPublished(lesson.getIsPublished());
        dto.setThumbnailUrl(lesson.getThumbnailUrl());
        dto.setCreatedAt(lesson.getCreatedAt());
        dto.setExerciseCount(lesson.getExercises().size());
        
        // Add user progress status if userId is provided
        if (userId != null) {
            Progress progress = progressRepository.findByUserIdAndLessonId(userId, lesson.getId())
                    .orElse(null);
            dto.setUserStatus(progress != null ? progress.getStatus().name() : "NOT_STARTED");
        }
        
        return dto;
    }
}
