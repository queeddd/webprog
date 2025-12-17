import React, { useState } from 'react';
import UserList from './UserList';
import '../auth.css';

const Dashboard = ({ currentUser, onLogout }) => {
    const [users] = useState([
        { username: 'Алексей Петров', email: 'alex@example.com', isOnline: true },
        { username: 'Мария Иванова', email: 'maria@example.com', isOnline: false },
        { username: 'Иван Сидоров', email: 'ivan@example.com', isOnline: true },
        { username: 'Ольга Кузнецова', email: 'olga@example.com', isOnline: true },
        { username: 'Дмитрий Смирнов', email: 'dmitry@example.com', isOnline: false },
    ]);

    const currentTime = new Date().toLocaleTimeString('ru-RU', {
        hour: '2-digit',
        minute: '2-digit'
    });

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <div>
                    <h2>Добро пожаловать, {currentUser.username}!</h2>
                    <p style={{ color: '#666', marginTop: '8px' }}>
                        Время входа: {currentTime}
                    </p>
                </div>
                <button onClick={onLogout} className="logout-button">
                    Выйти из системы
                </button>
            </div>

            <div className="dashboard-content">
                <div className="user-info-card">
                    <h3>Ваш профиль</h3>
                    <p><strong>Имя пользователя:</strong> {currentUser.username}</p>
                    {currentUser.email && <p><strong>Email:</strong> {currentUser.email}</p>}
                    {currentUser.loginTime && <p><strong>Время входа:</strong> {currentUser.loginTime}</p>}
                    <p><strong>Статус:</strong> <span className="online-status">🟢 Онлайн</span></p>
                    <p style={{ marginTop: '20px', fontSize: '14px', color: '#777' }}>
                        Используйте кнопку "Выйти" для завершения сеанса
                    </p>
                </div>

                <UserList users={users} />
            </div>

            <div style={{
                marginTop: '40px',
                padding: '20px',
                background: 'rgba(102, 126, 234, 0.05)',
                borderRadius: '12px',
                textAlign: 'center',
                color: '#666',
                fontSize: '14px'
            }}>
                <p>Всего пользователей в системе: <strong>{users.length}</strong></p>
                <p>Онлайн: <strong>{users.filter(u => u.isOnline).length}</strong></p>
            </div>
        </div>
    );
};

export default Dashboard;