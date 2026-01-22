import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
};

export const courseAPI = {
  getCourses: (params) => api.get('/courses', { params }),
  getAllCourses: (params) => api.get('/courses/all', { params }),
  createCourse: (course) => api.post('/courses', course),
  updateCourse: (id, course) => api.put(`/courses/${id}`, course),
  publishCourse: (id) => api.post(`/courses/${id}/publish`),
  enrollInCourse: (id, userId) => api.post(`/courses/${id}/enroll?userId=${userId}`),
  getCourseEnrollments: (id) => api.get(`/courses/${id}/enrollments`),
  addLesson: (courseId, lesson) => api.post(`/courses/${courseId}/lessons`, lesson),
};

export const lessonAPI = {
  getLesson: (id) => api.get(`/lessons/${id}`),
  submitQuiz: (lessonId, submission) => api.post(`/lessons/${lessonId}/quiz/submit`, submission),
  createQuiz: (lessonId, quiz) => api.post(`/lessons/${lessonId}/quiz`, quiz),
  getQuizSubmissions: (lessonId) => api.get(`/lessons/${lessonId}/quiz/submissions`),
};

export default api;