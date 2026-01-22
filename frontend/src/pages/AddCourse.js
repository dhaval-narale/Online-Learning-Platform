import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { courseAPI } from '../services/api';

const AddCourse = () => {
  const [newCourse, setNewCourse] = useState({
    title: '',
    description: '',
    tags: ''
  });
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleCreateCourse = async (e) => {
    e.preventDefault();
    try {
      const courseData = {
        ...newCourse,
        instructorId: 1 // Simplified
      };
      await courseAPI.createCourse(courseData);
      alert('Course created and published successfully!');
      setNewCourse({ title: '', description: '', tags: '' });
      navigate('/courses');
    } catch (error) {
      alert('Failed to create course');
    }
  };

  return (
    <div className="container">
      <h2>Create New Course</h2>
      <p>Welcome {user.username}! Fill in the details below to create your course.</p>
      
      <form onSubmit={handleCreateCourse} style={{maxWidth: '600px', margin: '0 auto'}}>
        <div className="form-group">
          <label>Course Title:</label>
          <input
            type="text"
            value={newCourse.title}
            onChange={(e) => setNewCourse({...newCourse, title: e.target.value})}
            placeholder="Enter course title"
            required
          />
        </div>
        
        <div className="form-group">
          <label>Course Description:</label>
          <textarea
            value={newCourse.description}
            onChange={(e) => setNewCourse({...newCourse, description: e.target.value})}
            placeholder="Describe what students will learn"
            rows="5"
            required
          />
        </div>
        
        <div className="form-group">
          <label>Tags (comma-separated):</label>
          <input
            type="text"
            value={newCourse.tags}
            onChange={(e) => setNewCourse({...newCourse, tags: e.target.value})}
            placeholder="e.g. programming, web development, javascript"
          />
        </div>
        
        <div style={{textAlign: 'center'}}>
          <button type="submit" className="btn" style={{marginRight: '1rem'}}>
            Create Course
          </button>
          <button 
            type="button" 
            onClick={() => navigate('/courses')}
            style={{background: '#6c757d', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer'}}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddCourse;