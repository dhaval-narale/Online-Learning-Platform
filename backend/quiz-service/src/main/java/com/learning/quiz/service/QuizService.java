package com.learning.quiz.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.learning.quiz.entity.Quiz;
import com.learning.quiz.entity.QuizSubmission;
import com.learning.quiz.repository.QuizRepository;
import com.learning.quiz.repository.QuizSubmissionRepository;

@Service
public class QuizService {
    
    @Autowired
    private QuizRepository quizRepository;
    
    @Autowired
    private QuizSubmissionRepository submissionRepository;
    
    public Quiz getQuizByLessonId(Long lessonId) {
        return quizRepository.findByLessonId(lessonId)
            .orElseThrow(() -> new RuntimeException("Quiz not found for lesson"));
    }
    
    public QuizSubmission submitQuiz(Long lessonId, Long userId, String answers) {
        Quiz quiz = getQuizByLessonId(lessonId);
        
        if (submissionRepository.existsByQuizIdAndUserId(quiz.getId(), userId)) {
            throw new RuntimeException("Quiz already submitted");
        }
        
        // Simple scoring logic - in real app, would parse questions and answers
        Integer score = calculateScore(quiz.getQuestions(), answers);
        
        QuizSubmission submission = new QuizSubmission(quiz.getId(), userId, answers, score);
        return submissionRepository.save(submission);
    }
    
    private Integer calculateScore(String questions, String answers) {
        // Simplified scoring - return random score between 60-100
        return 60 + (int)(Math.random() * 40);
    }
}