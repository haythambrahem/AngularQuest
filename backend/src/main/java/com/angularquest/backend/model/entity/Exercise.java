package com.angularquest.backend.model.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.Objects;

@Entity
@Table(name = "exercises")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Exercise {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "lesson_id", nullable = false)
    private Lesson lesson;
    
    @Column(nullable = false)
    private String title;
    
    @Column(length = 2000)
    private String description;
    
    @Column(nullable = false)
    private Integer orderIndex;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ExerciseType type;
    
    @Column(length = 10000)
    private String question;
    
    @Column(length = 10000)
    private String starterCode;
    
    @Column(length = 10000)
    private String solution;
    
    /**
     * Test cases stored in JSON format.
     * Expected schema:
     * [
     *   {
     *     "input": "test input value",
     *     "expectedOutput": "expected output value",
     *     "description": "Description of the test case"
     *   },
     *   ...
     * ]
     */
    @Column(length = 10000)
    private String testCases;
    
    @Column(length = 5000)
    private String hint;
    
    @Column(nullable = false)
    private Integer points = 10;
    
    public enum ExerciseType {
        MULTIPLE_CHOICE,
        CODE_COMPLETION,
        CODE_FROM_SCRATCH,
        BUG_FIX,
        DRAG_AND_DROP,
        TRUE_FALSE
    }
    
    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        Exercise exercise = (Exercise) o;
        return id != null && Objects.equals(id, exercise.id);
    }
    
    @Override
    public int hashCode() {
        return getClass().hashCode();
    }
}
