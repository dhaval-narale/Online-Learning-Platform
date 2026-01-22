import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { lessonAPI, courseAPI } from '../services/api';

const CourseDetail = () => {
  const { id } = useParams();
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [lessons, setLessons] = useState([]);
  const [newLesson, setNewLesson] = useState({
    title: '',
    content: '',
    videoUrl: ''
  });
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingLesson, setEditingLesson] = useState(null);
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isInstructor = user.role === 'INSTRUCTOR';

  // Mock course data - in real app, would fetch from API
  const course = {
    id: id,
    title: 'React Fundamentals',
    description: 'Learn the basics of React development'
  };

  useEffect(() => {
    loadLessons();
  }, []);

  const loadLessons = async () => {
    // Mock lessons - in real app would fetch from API
    setLessons([
      { id: 1, title: 'Introduction to React', content: 'React is a JavaScript library...', videoUrl: 'https://example.com/video1' },
      { id: 2, title: 'Components and Props', content: 'Components are the building blocks...', videoUrl: 'https://example.com/video2' }
    ]);
  };

  const handleAddLesson = async (e) => {
    e.preventDefault();
    try {
      // In real app: await courseAPI.addLesson(id, newLesson);
      const lesson = { ...newLesson, id: Date.now() };
      setLessons([...lessons, lesson]);
      setNewLesson({ title: '', content: '', videoUrl: '' });
      setShowAddForm(false);
      alert('Lesson added successfully!');
    } catch (error) {
      alert('Failed to add lesson');
    }
  };

  const handleEditLesson = async (e) => {
    e.preventDefault();
    try {
      // In real app: await courseAPI.updateLesson(editingLesson.id, editingLesson);
      setLessons(lessons.map(l => l.id === editingLesson.id ? editingLesson : l));
      setEditingLesson(null);
      alert('Lesson updated successfully!');
    } catch (error) {
      alert('Failed to update lesson');
    }
  };

  const handleDeleteLesson = async (lessonId) => {
    if (window.confirm('Are you sure you want to delete this lesson?')) {
      try {
        // In real app: await courseAPI.deleteLesson(lessonId);
        setLessons(lessons.filter(l => l.id !== lessonId));
        alert('Lesson deleted successfully!');
      } catch (error) {
        alert('Failed to delete lesson');
      }
    }
  };

  const handleLessonClick = async (lesson) => {
    setSelectedLesson(lesson);
  };

  const handleQuizSubmit = async (lessonId) => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (!user.username) {
      alert('Please login to submit quiz');
      return;
    }

    try {
      await lessonAPI.submitQuiz(lessonId, {
        userId: 1, // Simplified
        answers: JSON.stringify(quizAnswers)
      });
      alert('Quiz submitted successfully!');
    } catch (error) {
      alert('Quiz submission failed');
    }
  };

  return (
    <div className="container">
      <h2>{course.title}</h2>
      <p>{course.description}</p>

      <div style={{display: 'flex', gap: '2rem'}}>
        <div style={{flex: 1}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <h3>Lessons</h3>
            {isInstructor && (
              <button 
                onClick={() => setShowAddForm(true)}
                className="btn"
                style={{fontSize: '0.9rem'}}
              >
                Add New Lesson
              </button>
            )}
          </div>
          
          {lessons.map(lesson => (
            <div key={lesson.id} style={{marginBottom: '1rem', border: '1px solid #ddd', padding: '1rem'}}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <button 
                  onClick={() => handleLessonClick(lesson)}
                  className="btn"
                  style={{textAlign: 'left', flex: 1, marginRight: '1rem'}}
                >
                  {lesson.title}
                </button>
                {isInstructor && (
                  <div>
                    <button 
                      onClick={() => setEditingLesson(lesson)}
                      style={{marginRight: '0.5rem', padding: '0.25rem 0.5rem', fontSize: '0.8rem'}}
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDeleteLesson(lesson.id)}
                      style={{padding: '0.25rem 0.5rem', fontSize: '0.8rem', backgroundColor: '#dc3545', color: 'white', border: 'none'}}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div style={{flex: 2}}>
          {/* Add/Edit Lesson Form */}
          {isInstructor && (showAddForm || editingLesson) && (
            <div style={{marginBottom: '2rem', padding: '1rem', border: '1px solid #ddd'}}>
              <h4>{editingLesson ? 'Edit Lesson' : 'Add New Lesson'}</h4>
              <form onSubmit={editingLesson ? handleEditLesson : handleAddLesson}>
                <div className="form-group">
                  <input
                    type="text"
                    placeholder="Lesson Title"
                    value={editingLesson ? editingLesson.title : newLesson.title}
                    onChange={(e) => {
                      if (editingLesson) {
                        setEditingLesson({...editingLesson, title: e.target.value});
                      } else {
                        setNewLesson({...newLesson, title: e.target.value});
                      }
                    }}
                    required
                  />
                </div>
                <div className="form-group">
                  <textarea
                    placeholder="Lesson Content"
                    value={editingLesson ? editingLesson.content : newLesson.content}
                    onChange={(e) => {
                      if (editingLesson) {
                        setEditingLesson({...editingLesson, content: e.target.value});
                      } else {
                        setNewLesson({...newLesson, content: e.target.value});
                      }
                    }}
                    rows="4"
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    type="url"
                    placeholder="Video URL (optional)"
                    value={editingLesson ? editingLesson.videoUrl : newLesson.videoUrl}
                    onChange={(e) => {
                      if (editingLesson) {
                        setEditingLesson({...editingLesson, videoUrl: e.target.value});
                      } else {
                        setNewLesson({...newLesson, videoUrl: e.target.value});
                      }
                    }}
                  />
                </div>
                <div>
                  <button type="submit" className="btn" style={{marginRight: '1rem'}}>
                    {editingLesson ? 'Update Lesson' : 'Add Lesson'}
                  </button>
                  <button 
                    type="button" 
                    onClick={() => {
                      setEditingLesson(null);
                      setShowAddForm(false);
                      setNewLesson({ title: '', content: '', videoUrl: '' });
                    }}
                    style={{padding: '0.5rem 1rem', backgroundColor: '#6c757d', color: 'white', border: 'none'}}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Lesson Content */}
          {selectedLesson ? (
            <div>
              <h3>{selectedLesson.title}</h3>
              <div style={{marginBottom: '2rem'}}>
                <p>{selectedLesson.content}</p>
                {selectedLesson.videoUrl && (
                  <p><strong>Video:</strong> <a href={selectedLesson.videoUrl} target="_blank" rel="noopener noreferrer">Watch Video</a></p>
                )}
              </div>

              {!isInstructor && (
                <div>
                  <h4>Quiz</h4>
                  <div style={{marginBottom: '1rem'}}>
                    <p>What is React?</p>
                    <label>
                      <input 
                        type="radio" 
                        name="q1" 
                        value="library"
                        onChange={(e) => setQuizAnswers({...quizAnswers, q1: e.target.value})}
                      />
                      A JavaScript library
                    </label><br/>
                    <label>
                      <input 
                        type="radio" 
                        name="q1" 
                        value="framework"
                        onChange={(e) => setQuizAnswers({...quizAnswers, q1: e.target.value})}
                      />
                      A JavaScript framework
                    </label>
                  </div>
                  <button 
                    onClick={() => handleQuizSubmit(selectedLesson.id)}
                    className="btn"
                  >
                    Submit Quiz
                  </button>
                </div>
              )}
            </div>
          ) : (
            <p>Select a lesson to view content</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;