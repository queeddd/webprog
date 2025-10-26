import React, { useState } from 'react';
import './auth.css';

const Login = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login data:', formData);
    alert('Логин: ' + formData.username);
  };

  return (
    <div className="form-container">
      <h2>Вход</h2>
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