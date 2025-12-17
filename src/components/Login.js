import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../auth.css';

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate(); // Добавляем навигацию

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.username.trim() || !formData.password.trim()) {
      setError('Пожалуйста, заполните все поля');
      return;
    }

    if (formData.username && formData.password) {
      onLogin({
        username: formData.username,
        email: 'user@example.com',
        loginTime: new Date().toLocaleString()
      });

      navigate('/table');
    } else {
      setError('Неверные учетные данные');
    }
  };

  return (
      <div className="form-container">
        <h2>Вход</h2>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <input
                type="text"
                name="username"
                placeholder="Имя пользователя"
                value={formData.username}
                onChange={handleChange}
                className="input-field"
            />
          </div>
          <div className="input-group">
            <input
                type="password"
                name="password"
                placeholder="Пароль"
                value={formData.password}
                onChange={handleChange}
                className="input-field"
            />
          </div>
          <button type="submit" className="submit-button">Войти</button>
        </form>
      </div>
  );
};

export default Login;