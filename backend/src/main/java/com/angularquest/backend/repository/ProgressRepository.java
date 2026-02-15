package com.angularquest.backend.repository;

import com.angularquest.backend.model.entity.Progress;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProgressRepository extends JpaRepository<Progress, Long> {
    
    Optional<Progress> findByUserIdAndLessonId(Long userId, Long lessonId);
    
    List<Progress> findByUserIdOrderByUpdatedAtDesc(Long userId);
    
    Long countByUserIdAndStatus(Long userId, Progress.Status status);
}
