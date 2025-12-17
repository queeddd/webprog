import React, { useState } from 'react';
import '../auth.css';

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');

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
        loginTime: new Date().toLocaleString('ru-RU')
      });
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
            <label htmlFor="username">Имя пользователя</label>
            <input
                type="text"
                id="username"
                name="username"
                placeholder="Введите имя пользователя"
                value={formData.username}
                onChange={handleChange}
                className="input-field"
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Пароль</label>
            <div className="password-container">
              <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Введите пароль"
                  value={formData.password}
                  onChange={handleChange}
                  className="input-field"
              />
            </div>
          </div>
          <button type="submit" className="submit-button">Войти в систему</button>
        </form>
      </div>
  );
};

export default Login;