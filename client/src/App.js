import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import './auth.css';

const App = () => {
  const [currentForm, setCurrentForm] = useState('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const handleLogin = (userData) => {
    setCurrentUser(userData);
    setIsLoggedIn(true);
  };

  const handleRegister = (userData) => {
    setCurrentUser(userData);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setCurrentForm('login');
  };

  const AuthComponent = () => (
      <div className="app-container">
        <div className="tab-buttons">
          <button
              onClick={() => setCurrentForm('login')}
              className={`tab-button ${currentForm === 'login' ? 'active' : ''}`}
          >
            Вход
          </button>
          <button
              onClick={() => setCurrentForm('register')}
              className={`tab-button ${currentForm === 'register' ? 'active' : ''}`}
          >
            Регистрация
          </button>
        </div>
        {currentForm === 'login'
            ? <Login onLogin={handleLogin} />
            : <Register onRegister={handleRegister} />
        }
      </div>
  );

  return (
      <Router>
        <Routes>
          <Route path="/auth" element={<AuthComponent />} />

          <Route path="/table" element={
            isLoggedIn ? (
                <Dashboard currentUser={currentUser} onLogout={handleLogout} />
            ) : (
                <Navigate to="/auth" replace />
            )
          } />

          <Route path="/" element={<Navigate to="/auth" replace />} />

          <Route path="*" element={<Navigate to="/auth" replace />} />
        </Routes>
      </Router>
  );
};

export default App;