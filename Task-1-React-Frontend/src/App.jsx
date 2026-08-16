import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Login from './components/Login';
import Signup from './components/Signup';
import UserList from './components/UserList';

function App() {
  return (
    <Router>
      <div style={{ maxWidth: '800px', margin: '40px auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
        <nav style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(3, 1fr)', 
          gap: '15px', 
          marginBottom: '30px' 
        }}>
          <Link to="/login" style={{ 
            padding: '12px', 
            textAlign: 'center', 
            background: '#0284c7', 
            color: 'white', 
            textDecoration: 'none', 
            fontWeight: 'bold', 
            borderRadius: '6px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            Login
          </Link>
          <Link to="/signup" style={{ 
            padding: '12px', 
            textAlign: 'center', 
            background: '#0284c7', 
            color: 'white', 
            textDecoration: 'none', 
            fontWeight: 'bold', 
            borderRadius: '6px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            Sign Up
          </Link>
          <Link to="/users" style={{ 
            padding: '12px', 
            textAlign: 'center', 
            background: '#0284c7', 
            color: 'white', 
            textDecoration: 'none', 
            fontWeight: 'bold', 
            borderRadius: '6px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            User List
          </Link>
        </nav>

        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/users" element={<UserList />} />
          <Route path="/" element={<Login />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;