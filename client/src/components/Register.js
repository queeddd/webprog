import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../auth.css';

const Register = ({ onRegister }) => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const API_URL = 'http://localhost:5000';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!formData.username.trim() || !formData.email.trim() || !formData.password.trim()) {
      setError('Пожалуйста, заполните все поля');
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Пароль должен содержать минимум 6 символов');
      setLoading(false);
      return;
    }

    if (!formData.email.includes('@')) {
      setError('Введите корректный email');
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post(`${API_URL}/register`, {
        username: formData.username,
        email: formData.email,
        password: formData.password
      });

      console.log('Ответ от сервера:', response.data);

      if (response.data.success) {
        onRegister(response.data.user);
        navigate('/table');
      } else {
        setError(response.data.message || 'Ошибка регистрации');
      }
    } catch (err) {
      console.error('Ошибка при регистрации:', err);
      setError(err.response?.data?.message || 'Ошибка соединения с сервером');
    } finally {
      setLoading(false);
    }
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
                disabled={loading}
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
                disabled={loading}
            />
          </div>
          <div className="input-group">
            <div className="password-container">
              <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Пароль (минимум 6 символов)"
                  value={formData.password}
                  onChange={handleChange}
                  className="input-field"
                  style={{paddingRight: '50px'}}
                  disabled={loading}
              />
              <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="toggle-password"
                  disabled={loading}
              >
              </button>
            </div>
          </div>
          <button
              type="submit"
              className="submit-button register-button"
              disabled={loading}
          >
            {loading ? 'Регистрация...' : 'Зарегистрироваться'}
          </button>
        </form>
      </div>
  );
};

export default Register;