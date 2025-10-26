import React, { useState } from 'react';
import Login from './components/login';
import Register from './components/register';
import './auth.css';

const App = () => {
  const [currentForm, setCurrentForm] = useState('login');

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
      {currentForm === 'login' ? <Login /> : <Register />}
    </div>
  );
};

export default App;