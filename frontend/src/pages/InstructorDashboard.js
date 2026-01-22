import React, { useState, useEffect } from 'react';
import { courseAPI, lessonAPI } from '../services/api';

const InstructorDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [enrollments, setEnrollments] = useState([]);
  const [quizSubmissions, setQuizSubmissions] = useState([]);
  const [newCourse, setNewCourse] = useState({
    title: '',
    description: '',
    tags: ''
  });
  const [newLesson, setNewLesson] = useState({
    title: '',
    content: '',
    videoUrl: ''
  });
  const [newQuiz, setNewQuiz] = useState({
    questions: ''
  });
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    loadMyCourses();
  }, []);

  const loadMyCourses = async () => {
    try {
      const response = await courseAPI.getAllCourses({});
      setCourses(response.data.content || []);
    } catch (error) {
      console.error('Failed to load courses');
    }
  };

  const loadCourseDetails = async (courseId) => {
    try {
      const [enrollmentsRes] = await Promise.all([
        courseAPI.getCourseEnrollments(courseId)
      ]);
      setEnrollments(enrollmentsRes.data || []);
    } catch (error) {
      console.error('Failed to load course details');
    }
  };

  const handleCreateCourse = async (e) => {
    e.preventDefault();
    try {
      const courseData = {
        ...newCourse,
        instructorId: 1
      };
      await courseAPI.createCourse(courseData);
      alert('Course created successfully!');
      setNewCourse({ title: '', description: '', tags: '' });
      loadMyCourses();
    } catch (error) {
      alert('Failed to create course');
    }
  };

  const handleAddLesson = async (e) => {
    e.preventDefault();
    if (!selectedCourse) return;
    
    try {
      await courseAPI.addLesson(selectedCourse.id, newLesson);
      alert('Lesson added successfully!');
      setNewLesson({ title: '', content: '', videoUrl: '' });
    } catch (error) {
      alert('Failed to add lesson');
    }
  };

  const handleCreateQuiz = async (e) => {
    e.preventDefault();
    if (!selectedCourse) return;
    
    try {
      // For simplicity, create quiz for the first lesson
      const quiz = {
        lessonId: 1, // Simplified
        questions: newQuiz.questions
      };
      await lessonAPI.createQuiz(1, quiz);
      alert('Quiz created successfully!');
      setNewQuiz({ questions: '' });
    } catch (error) {
      alert('Failed to create quiz');
    }
  };

  const handlePublishCourse = async (courseId) => {
    try {
      await courseAPI.publishCourse(courseId);
      alert('Course published successfully!');
      loadMyCourses();
    } catch (error) {
      alert('Failed to publish course');
    }
  };

  return (
    <div className="container">
      <h2>Instructor Dashboard - Welcome {user.username}!</h2>

      <div style={{display: 'flex', gap: '2rem'}}>
        <div style={{flex: 1}}>
          <h3>Create New Course</h3>
          <form onSubmit={handleCreateCourse} style={{marginBottom: '2rem'}}>
            <div className="form-group">
              <input
                type="text"
                placeholder="Course Title"
                value={newCourse.title}
                onChange={(e) => setNewCourse({...newCourse, title: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <textarea
                placeholder="Course Description"
                value={newCourse.description}
                onChange={(e) => setNewCourse({...newCourse, description: e.target.value})}
                rows="3"
                required
              />
            </div>
            <div className="form-group">
              <input
                type="text"
                placeholder="Tags (comma-separated)"
                value={newCourse.tags}
                onChange={(e) => setNewCourse({...newCourse, tags: e.target.value})}
              />
            </div>
            <button type="submit" className="btn">Create Course</button>
          </form>

          <h3>My Courses ({courses.length})</h3>
          {courses.map(course => (
            <div key={course.id} className="course-card" style={{marginBottom: '1rem'}}>
              <h4>{course.title}</h4>
              <p><strong>Status:</strong> {course.isPublished ? 'Published' : 'Draft'}</p>
              <div>
                <button 
                  onClick={() => {
                    setSelectedCourse(course);
                    loadCourseDetails(course.id);
                  }}
                  className="btn"
                  style={{marginRight: '1rem'}}
                >
                  Manage
                </button>
                {!course.isPublished && (
                  <button 
                    onClick={() => handlePublishCourse(course.id)}
                    className="btn"
                  >
                    Publish
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {selectedCourse && (
          <div style={{flex: 1}}>
            <h3>Managing: {selectedCourse.title}</h3>
            
            <div style={{marginBottom: '2rem'}}>
              <h4>Add Lesson</h4>
              <form onSubmit={handleAddLesson}>
                <div className="form-group">
                  <input
                    type="text"
                    placeholder="Lesson Title"
                    value={newLesson.title}
                    onChange={(e) => setNewLesson({...newLesson, title: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <textarea
                    placeholder="Lesson Content"
                    value={newLesson.content}
                    onChange={(e) => setNewLesson({...newLesson, content: e.target.value})}
                    rows="3"
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    type="url"
                    placeholder="Video URL (optional)"
                    value={newLesson.videoUrl}
                    onChange={(e) => setNewLesson({...newLesson, videoUrl: e.target.value})}
                  />
                </div>
                <button type="submit" className="btn">Add Lesson</button>
              </form>
            </div>

            <div style={{marginBottom: '2rem'}}>
              <h4>Create Quiz</h4>
              <form onSubmit={handleCreateQuiz}>
                <div className="form-group">
                  <textarea
                    placeholder="Quiz Questions (JSON format)"
                    value={newQuiz.questions}
                    onChange={(e) => setNewQuiz({...newQuiz, questions: e.target.value})}
                    rows="4"
                    required
                  />
                </div>
                <button type="submit" className="btn">Create Quiz</button>
              </form>
            </div>

            <div>
              <h4>Enrolled Students ({enrollments.length})</h4>
              {enrollments.map(enrollment => (
                <div key={enrollment.id} style={{padding: '0.5rem', border: '1px solid #ddd', marginBottom: '0.5rem'}}>
                  <p>User ID: {enrollment.userId}</p>
                  <p>Enrolled: {new Date(enrollment.enrolledAt).toLocaleDateString()}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InstructorDashboard;