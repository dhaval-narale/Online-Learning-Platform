package com.learning.quiz.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.learning.quiz.entity.Quiz;
import com.learning.quiz.entity.QuizSubmission;
import com.learning.quiz.service.QuizService;


@RestController
@RequestMapping("/lessons")
public class QuizController {
    
    @Autowired
    private QuizService quizService;
    
    @PostMapping("/{id}/quiz/submit")
    public ResponseEntity<QuizSubmission> submitQuiz(
            @PathVariable Long id, 
            @RequestBody Map<String, Object> submission) {
        
        Long userId = Long.valueOf(submission.get("userId").toString());
        String answers = submission.get("answers").toString();
        
        QuizSubmission result = quizService.submitQuiz(id, userId, answers);
        return ResponseEntity.ok(result);
    }
    
    @GetMapping("/{id}/quiz")
    public ResponseEntity<Quiz> getQuiz(@PathVariable Long id) {
        Quiz quiz = quizService.getQuizByLessonId(id);
        return ResponseEntity.ok(quiz);
    }
}