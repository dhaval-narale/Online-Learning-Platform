package com.learning.course.controller;

import com.learning.course.entity.*;
import com.learning.course.service.CourseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/courses")
public class CourseController {
    
    @Autowired
    private CourseService courseService;
    
    @GetMapping("/all")
    public ResponseEntity<Page<Course>> getAllCourses(
            @RequestParam(required = false) String tag,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        
        Page<Course> courses = courseService.getAllCourses(tag, PageRequest.of(page, size));
        return ResponseEntity.ok(courses);
    }
    
    @GetMapping
    public ResponseEntity<Page<Course>> getCourses(
            @RequestParam(required = false) String tag,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        
        Page<Course> courses = courseService.getPublishedCourses(tag, PageRequest.of(page, size));
        return ResponseEntity.ok(courses);
    }
    
    @PostMapping
    public ResponseEntity<Course> createCourse(@RequestBody Course course) {
        Course created = courseService.createCourse(course);
        return ResponseEntity.ok(created);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Course> updateCourse(@PathVariable Long id, @RequestBody Course course) {
        Course updated = courseService.updateCourse(id, course);
        return ResponseEntity.ok(updated);
    }
    
    @PostMapping("/{id}/publish")
    public ResponseEntity<Course> publishCourse(@PathVariable Long id) {
        Course published = courseService.publishCourse(id);
        return ResponseEntity.ok(published);
    }
    
    @PostMapping("/{id}/enroll")
    public ResponseEntity<Enrollment> enrollInCourse(@PathVariable Long id, @RequestParam Long userId) {
        Enrollment enrollment = courseService.enrollInCourse(id, userId);
        return ResponseEntity.ok(enrollment);
    }
}
