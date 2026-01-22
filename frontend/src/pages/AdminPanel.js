import React, { useState, useEffect } from 'react';
import { courseAPI } from '../services/api';

const AdminPanel = () => {
  const [courses, setCourses] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadCourses();
    // Mock users data
    setUsers([
      { id: 1, username: 'john_doe', email: 'john@example.com', role: 'STUDENT' },
      { id: 2, username: 'jane_instructor', email: 'jane@example.com', role: 'INSTRUCTOR' }
    ]);
  }, []);

  const loadCourses = async () => {
    try {
      const response = await courseAPI.getCourses({});
      setCourses(response.data.content || []);
    } catch (error) {
      console.error('Failed to load courses');
    }
  };

  const handlePublishCourse = async (courseId) => {
    try {
      await courseAPI.publishCourse(courseId);
      alert('Course published successfully!');
      loadCourses();
    } catch (error) {
      alert('Failed to publish course');
    }
  };

  return (
    <div className="container">
      <h2>Admin Panel</h2>

      <div style={{marginBottom: '3rem'}}>
        <h3>Course Management</h3>
        <div className="course-grid">
          {courses.map(course => (
            <div key={course.id} className="course-card">
              <h4>{course.title}</h4>
              <p>{course.description}</p>
              <p><strong>Instructor ID:</strong> {course.instructorId}</p>
              <p><strong>Status:</strong> {course.isPublished ? 'Published' : 'Draft'}</p>
              <p><strong>Tags:</strong> {course.tags}</p>
              {!course.isPublished && (
                <button 
                  onClick={() => handlePublishCourse(course.id)}
                  className="btn"
                >
                  Publish Course
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3>User Management</h3>
        <table style={{width: '100%', borderCollapse: 'collapse'}}>
          <thead>
            <tr style={{borderBottom: '1px solid #ddd'}}>
              <th style={{padding: '1rem', textAlign: 'left'}}>Username</th>
              <th style={{padding: '1rem', textAlign: 'left'}}>Email</th>
              <th style={{padding: '1rem', textAlign: 'left'}}>Role</th>
              <th style={{padding: '1rem', textAlign: 'left'}}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id} style={{borderBottom: '1px solid #eee'}}>
                <td style={{padding: '1rem'}}>{user.username}</td>
                <td style={{padding: '1rem'}}>{user.email}</td>
                <td style={{padding: '1rem'}}>{user.role}</td>
                <td style={{padding: '1rem'}}>
                  <button className="btn" style={{fontSize: '0.8rem'}}>
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPanel;