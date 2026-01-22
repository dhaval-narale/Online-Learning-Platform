import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import CourseCatalog from './pages/CourseCatalog';
import CourseDetail from './pages/CourseDetail';
import InstructorDashboard from './pages/InstructorDashboard';
import AddCourse from './pages/AddCourse';
import AdminPanel from './pages/AdminPanel';
import Navbar from './components/Navbar';
import './App.css';

function App() {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isLoggedIn = !!token;
  
  console.log('Auth check:', { isLoggedIn, userRole: user.role, token: !!token });
  
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/courses" element={<CourseCatalog />} />
          <Route path="/courses/:id" element={<CourseDetail />} />
          <Route path="/instructor" element={
            isLoggedIn && user.role === 'INSTRUCTOR' ? 
              <AddCourse /> : 
              <Navigate to="/login" />
          } />
          <Route path="/dashboard" element={
            isLoggedIn && user.role === 'INSTRUCTOR' ? 
              <InstructorDashboard /> : 
              <Navigate to="/login" />
          } />
          <Route path="/admin" element={
            isLoggedIn && user.role === 'ADMIN' ? 
              <AdminPanel /> : 
              <Navigate to="/login" />
          } />
          <Route path="/" element={<Navigate to="/courses" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;