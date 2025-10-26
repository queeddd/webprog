import React, { useState } from 'react';
import './auth.css';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Register data:', formData);
    alert('Регистрация: ' + formData.username);
  };

  return (
    <div className="form-container">
      <h2>Регистрация</h2>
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
              {showPassword ? '👁️' : '👁️‍🗨️'}
            </button>
          </div>
        </div>
        <button type="submit" className="submit-button register-button">Зарегистрироваться</button>
      </form>
    </div>
  );
};

export default Register;