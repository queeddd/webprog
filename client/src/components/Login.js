import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../auth.css';

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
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

    if (!formData.username.trim() || !formData.password.trim()) {
      setError('Пожалуйста, заполните все поля');
      setLoading(false);
      return;
    }

    try {
      // Отправляем POST-запрос на сервер с включением куки
      const response = await axios.post(`${API_URL}/login`, {
        username: formData.username,
        password: formData.password
      }, {
        withCredentials: true // ОБЯЗАТЕЛЬНО для сессий!
      });

      console.log('Ответ от сервера:', response.data);

      if (response.data.success) {
        // Передаем данные пользователя в App.js
        onLogin(response.data.user);
        // Редирект на таблицу
        navigate('/table');
      } else {
        setError(response.data.message || 'Ошибка авторизации');
      }
    } catch (err) {
      console.error('Ошибка при входе:', err);
      // Проверяем разные типы ошибок
      if (err.response && err.response.status === 401) {
        setError('Неверное имя пользователя или пароль');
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
                disabled={loading}
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Пароль</label>
            <input
                type="password"
                id="password"
                name="password"
                placeholder="Введите пароль"
                value={formData.password}
                onChange={handleChange}
                className="input-field"
                disabled={loading}
            />
          </div>
          <button
              type="submit"
              className="submit-button"
              disabled={loading}
          >
            {loading ? 'Выполняется вход...' : 'Войти в систему'}
          </button>
        </form>
      </div>
  );
};

export default Login;