import React, { useState } from 'react';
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

  if (isLoggedIn && currentUser) {
    return <Dashboard currentUser={currentUser} onLogout={handleLogout} />;
  }

  return (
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
};

export default App;