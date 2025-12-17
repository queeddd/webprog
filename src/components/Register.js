import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../auth.css';

const Register = ({ onRegister }) => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate(); // Добавляем навигацию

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
      setError('Введите корректный email');
      return;
    }

    onRegister({
      username: formData.username,
      email: formData.email,
      isNewUser: true
    });

    navigate('/table');
  };

  return (
      <div className="form-container">
        <h2>Регистрация</h2>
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
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="input-field"
            />
          </div>
          <div className="input-group">
            <div className="password-container">
              <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Пароль"
                  value={formData.password}
                  onChange={handleChange}
                  className="input-field"
                  style={{paddingRight: '50px'}}
              />
              <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="toggle-password"
              >
              </button>
            </div>
          </div>
          <button type="submit" className="submit-button register-button">Зарегистрироваться</button>
        </form>
      </div>
  );
};

export default Register;