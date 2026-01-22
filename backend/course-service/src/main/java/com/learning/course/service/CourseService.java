package com.learning.course.service;

import com.learning.course.entity.*;
import com.learning.course.repository.CourseRepository;
import com.learning.course.repository.LessonRepository;
import com.learning.course.repository.EnrollmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CourseService {
    
    @Autowired
    private CourseRepository courseRepository;
    
    @Autowired
    private LessonRepository lessonRepository;
    
    @Autowired
    private EnrollmentRepository enrollmentRepository;
    
    public Page<Course> getAllCourses(String tag, Pageable pageable) {
        return courseRepository.findAllCourses(tag, pageable);
    }
    
    public Page<Course> getPublishedCourses(String tag, Pageable pageable) {
        return courseRepository.findPublishedCourses(tag, pageable);
    }
    
    public Course createCourse(Course course) {
        course.setIsPublished(true); // Auto-publish new courses
        return courseRepository.save(course);
    }
    
    public Course updateCourse(Long id, Course courseDetails) {
        Course course = courseRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Course not found"));
        
        course.setTitle(courseDetails.getTitle());
        course.setDescription(courseDetails.getDescription());
        course.setTags(courseDetails.getTags());
        
        return courseRepository.save(course);
    }
    
    public Course publishCourse(Long id) {
        Course course = courseRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Course not found"));
        
        course.setIsPublished(true);
        return courseRepository.save(course);
    }
    
    public Enrollment enrollInCourse(Long courseId, Long userId) {
        if (enrollmentRepository.existsByCourseIdAndUserId(courseId, userId)) {
            throw new RuntimeException("Already enrolled");
        }
        
        Course course = courseRepository.findById(courseId)
            .orElseThrow(() -> new RuntimeException("Course not found"));
        
        Enrollment enrollment = new Enrollment(course, userId);
        return enrollmentRepository.save(enrollment);
    }
    
    public Lesson getLesson(Long id) {
        return lessonRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Lesson not found"));
    }
}