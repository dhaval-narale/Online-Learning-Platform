package com.learning.course.controller;

import com.learning.course.entity.Lesson;
import com.learning.course.service.CourseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/lessons")
public class LessonController {
    
    @Autowired
    private CourseService courseService;
    
    @GetMapping("/{id}")
    public ResponseEntity<Lesson> getLesson(@PathVariable Long id) {
        Lesson lesson = courseService.getLesson(id);
        return ResponseEntity.ok(lesson);
    }
}