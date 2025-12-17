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

  const API_URL = 'http://localhost:5000'; // Базовый URL сервера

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
      const response = await axios.post(`${API_URL}/login`, {
        username: formData.username,
        password: formData.password
      });

      console.log('Ответ от сервера:', response.data);

      if (response.data.success) {
        onLogin(response.data.user);
        navigate('/table');
      } else {
        setError(response.data.message || 'Ошибка авторизации');
      }
    } catch (err) {
      console.error('Ошибка при входе:', err);
      setError(err.response?.data?.message || 'Ошибка соединения с сервером');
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
                type="password"
                name="password"
                placeholder="Пароль"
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
            {loading ? 'Выполняется вход...' : 'Войти'}
          </button>
        </form>
      </div>
  );
};

export default Login;