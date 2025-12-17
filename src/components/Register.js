import React, { useState } from 'react';
import '../auth.css';

const Register = ({ onRegister }) => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.username.trim() || !formData.email.trim() || !formData.password.trim()) {
      setError('Пожалуйста, заполните все поля');
      return;
    }

    if (formData.password.length < 6) {
      setError('Пароль должен содержать минимум 6 символов');
      return;
    }

    if (!formData.email.includes('@')) {
      setError('Введите корректный email адрес');
      return;
    }

    onRegister({
      username: formData.username,
      email: formData.email,
      isNewUser: true,
      loginTime: new Date().toLocaleString('ru-RU')
    });
  };

  return (
      <div className="form-container">
        <h2>Регистрация</h2>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="username">Имя пользователя</label>
            <input
                type="text"
                id="username"
                name="username"
                placeholder="Придумайте имя пользователя"
                value={formData.username}
                onChange={handleChange}
                className="input-field"
            />
          </div>
          <div className="input-group">
            <label htmlFor="email">Email адрес</label>
            <input
                type="email"
                id="email"
                name="email"
                placeholder="Введите ваш email"
                value={formData.email}
                onChange={handleChange}
                className="input-field"
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Пароль</label>
            <div className="password-container">
              <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  placeholder="Придумайте пароль (минимум 6 символов)"
                  value={formData.password}
                  onChange={handleChange}
                  className="input-field"
                  style={{paddingRight: '50px'}}
              />
              <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="toggle-password"
                  aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
          </div>
          <button type="submit" className="submit-button register-button">
            Зарегистрироваться
          </button>
        </form>
      </div>
  );
};

export default Register;