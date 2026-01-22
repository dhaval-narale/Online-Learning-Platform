package com.learning.course.repository;

import com.learning.course.entity.Course;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface CourseRepository extends JpaRepository<Course, Long> {
    
    @Query("SELECT c FROM Course c WHERE c.isPublished = true AND (:tag IS NULL OR c.tags LIKE %:tag%)")
    Page<Course> findPublishedCourses(@Param("tag") String tag, Pageable pageable);
    
    @Query("SELECT c FROM Course c WHERE (:tag IS NULL OR c.tags LIKE %:tag%)")
    Page<Course> findAllCourses(@Param("tag") String tag, Pageable pageable);
    
    Page<Course> findByInstructorId(Long instructorId, Pageable pageable);
}