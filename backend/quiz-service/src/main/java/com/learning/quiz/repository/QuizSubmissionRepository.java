package com.learning.quiz.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.learning.quiz.entity.QuizSubmission;

public interface QuizSubmissionRepository extends JpaRepository<QuizSubmission, Long> {
    boolean existsByQuizIdAndUserId(Long quizId, Long userId);
    // List<QuizSubmission> findByQuizId(Long quizId);
}