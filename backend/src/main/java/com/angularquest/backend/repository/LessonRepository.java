package com.angularquest.backend.repository;

import com.angularquest.backend.model.entity.Lesson;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LessonRepository extends JpaRepository<Lesson, Long> {
    
    List<Lesson> findByIsPublishedTrueOrderByOrderIndexAsc();
    
    List<Lesson> findByCategoryOrderByOrderIndexAsc(Lesson.Category category);
    
    List<Lesson> findByDifficultyOrderByOrderIndexAsc(Lesson.Difficulty difficulty);
    
    long countByIsPublishedTrue();
}
