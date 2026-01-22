package com.learning.quiz.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "quizzes")
public class Quiz {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private Long lessonId;
    
    @Column(columnDefinition = "JSON")
    private String questions;
    
    // Constructors
    public Quiz() {}
    
    public Quiz(Long lessonId, String questions) {
        this.lessonId = lessonId;
        this.questions = questions;
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public Long getLessonId() { return lessonId; }
    public void setLessonId(Long lessonId) { this.lessonId = lessonId; }
    
    public String getQuestions() { return questions; }
    public void setQuestions(String questions) { this.questions = questions; }
}