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
      setError('Введите корректный email адрес');
      setLoading(false);
      return;
    }

    try {
      // Отправляем POST-запрос на сервер с включением куки
      const response = await axios.post(`${API_URL}/register`, {
        username: formData.username,
        email: formData.email,
        password: formData.password
      }, {
        withCredentials: true // ОБЯЗАТЕЛЬНО для сессий!
      });

      console.log('Ответ от сервера:', response.data);

      if (response.data.success) {
        // Передаем данные пользователя в App.js
        onRegister(response.data.user);
        // Редирект на таблицу
        navigate('/table');
      } else {
        setError(response.data.message || 'Ошибка регистрации');
      }
    } catch (err) {
      console.error('Ошибка при регистрации:', err);
      // Проверяем разные типы ошибок
      if (err.response && err.response.status === 409) {
        setError('Пользователь с таким именем или email уже существует');
      } else if (err.response && err.response.status === 400) {
        setError(err.response.data.message || 'Ошибка валидации');
      } else {
        setError('Ошибка соединения с сервером');
      }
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
            <label htmlFor="username">Имя пользователя</label>
            <input
                type="text"
                id="username"
                name="username"
                placeholder="Придумайте имя пользователя"
                value={formData.username}
                onChange={handleChange}
                className="input-field"
                disabled={loading}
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
                disabled={loading}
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
                  disabled={loading}
              />
              <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="toggle-password"
                  disabled={loading}
                  aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}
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