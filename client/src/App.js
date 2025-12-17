import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import './auth.css';

const App = () => {
  const [currentForm, setCurrentForm] = useState('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const API_URL = 'http://localhost:5000';

  // Проверяем сессию при загрузке приложения
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/check-auth`, {
        withCredentials: true
      });

      if (response.data.isAuthenticated && response.data.user) {
        setCurrentUser(response.data.user);
        setIsLoggedIn(true);
        console.log('Пользователь авторизован по сессии:', response.data.user.username);
      }
    } catch (err) {
      console.log('Пользователь не авторизован или ошибка проверки сессии');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (userData) => {
    setCurrentUser(userData);
    setIsLoggedIn(true);
    console.log('Пользователь вошел:', userData.username);
  };

  const handleRegister = (userData) => {
    setCurrentUser(userData);
    setIsLoggedIn(true);
    console.log('Пользователь зарегистрирован:', userData.username);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsLoggedIn(false);
    console.log('Пользователь вышел');
  };

  // Компонент для отображения форм авторизации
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
        <div style={{ marginTop: '20px', textAlign: 'center', color: 'rgba(255,255,255,0.7)' }}>
          <p>🔐 Используется аутентификация через сессии</p>
          <p style={{ fontSize: '12px' }}>Сессии хранятся на сервере, клиенту передается только session ID</p>
        </div>
      </div>
  );

  if (loading) {
    return (
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          background: 'dimgray',
          color: 'white'
        }}>
          <div style={{ textAlign: 'center' }}>
            <div className="loading-spinner" style={{ margin: '0 auto 20px' }}></div>
            <p>Проверка сессии...</p>
          </div>
        </div>
    );
  }

  return (
      <Router>
        <Routes>
          {/* Маршрут 1: для авторизации (по умолчанию) */}
          <Route path="/auth" element={
            isLoggedIn ? (
                <Navigate to="/table" replace />
            ) : (
                <AuthComponent />
            )
          } />

          {/* Маршрут 2: для таблицы пользователей (защищенный) */}
          <Route path="/table" element={
            isLoggedIn ? (
                <Dashboard currentUser={currentUser} onLogout={handleLogout} />
            ) : (
                <Navigate to="/auth" replace />
            )
          } />

          {/* Перенаправление корня на /auth */}
          <Route path="/" element={<Navigate to="/auth" replace />} />

          {/* Перенаправление всех остальных путей на /auth */}
          <Route path="*" element={<Navigate to="/auth" replace />} />
        </Routes>
      </Router>
  );
};

export default App;