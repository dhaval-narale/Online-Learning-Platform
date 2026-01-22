import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { courseAPI } from '../services/api';

const CourseCatalog = () => {
  const [courses, setCourses] = useState([]);
  const [filters, setFilters] = useState({
    tag: '',
    page: 0,
    size: 10
  });
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    loadCourses();
  }, [filters]);

  const loadCourses = async () => {
    try {
      console.log('Loading courses...');
      const response = await courseAPI.getCourses(filters);
      console.log('API Response:', response.data);
      
      // Handle the paginated response structure
      const coursesData = response.data.content || [];
      console.log('Courses found:', coursesData.length);
      setCourses(coursesData);
    } catch (error) {
      console.error('Failed to load courses:', error);
      console.error('Error response:', error.response?.data);
    }
  };

  const handleEnroll = async (courseId) => {
    if (!user.username) {
      alert('Please login to enroll');
      return;
    }
    
    try {
      await courseAPI.enrollInCourse(courseId, 1);
      alert('Enrolled successfully!');
    } catch (error) {
      alert('Enrollment failed');
    }
  };

  return (
    <div className="container">
      <div style={{marginBottom: '2rem'}}>
        <h2>Welcome to Learning Platform, {user.username || 'Guest'}!</h2>
        <p>Discover and enroll in courses to enhance your skills</p>
      </div>
      
      <div style={{marginBottom: '2rem'}}>
        <input
          type="text"
          placeholder="Filter by tag..."
          value={filters.tag}
          onChange={(e) => setFilters({...filters, tag: e.target.value})}
          style={{padding: '0.5rem', marginRight: '1rem'}}
        />
        <button onClick={loadCourses} className="btn">Refresh Courses</button>
      </div>

      <h3>Available Courses</h3>
      <div className="course-grid">
        {courses.length > 0 ? courses.map(course => (
          <div key={course.id} className="course-card">
            <h3>{course.title}</h3>
            <p>{course.description}</p>
            <p><strong>Tags:</strong> {course.tags}</p>
            <div>
              <Link to={`/courses/${course.id}`} className="btn" style={{marginRight: '1rem'}}>
                View Details
              </Link>
              <button 
                onClick={() => handleEnroll(course.id)} 
                className="btn"
                disabled={user.role === 'INSTRUCTOR'}
                style={{opacity: user.role === 'INSTRUCTOR' ? 0.5 : 1}}
              >
                {user.role === 'INSTRUCTOR' ? 'Cannot Enroll' : 'Enroll'}
              </button>
            </div>
          </div>
        )) : (
          <div style={{textAlign: 'center', padding: '2rem'}}>
            <p>No courses available. {user.role === 'INSTRUCTOR' && 'Create your first course from the Dashboard!'}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseCatalog;