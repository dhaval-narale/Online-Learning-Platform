import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isLoggedIn = !!localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="navbar">
      <h1>Learning Platform</h1>
      <nav>
        <Link to="/courses">Courses</Link>
        {isLoggedIn ? (
          <>
            {user.role === 'INSTRUCTOR' && <Link to="/instructor">Add Course</Link>}
            {user.role === 'ADMIN' && <Link to="/admin">Admin</Link>}
            <span>Welcome, {user.username}</span>
            <button onClick={handleLogout} className="btn">Logout</button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </nav>
    </div>
  );
};

export default Navbar;