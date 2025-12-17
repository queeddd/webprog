import React, { useState, useEffect } from 'react';
import UserList from './UserList';
import axios from 'axios';
import '../auth.css';

const Dashboard = ({ currentUser, onLogout }) => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [stats, setStats] = useState({ total: 0, online: 0 });

    const API_URL = 'http://localhost:5000';

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`${API_URL}/table`);

            if (response.data.success) {
                setUsers(response.data.data || []);
                const onlineCount = (response.data.data || []).filter(user => user.isOnline).length;
                setStats({
                    total: (response.data.data || []).length,
                    online: onlineCount
                });
            } else {
                setError(response.data.message || 'Ошибка загрузки данных');
            }
        } catch (err) {
            console.error('Ошибка при загрузке пользователей:', err);
            setError(err.response?.data?.message || 'Ошибка соединения с сервером');
        } finally {
            setLoading(false);
        }
    };

    const handleLogoutAndRefresh = () => {
        onLogout();
    };

    const handleRefresh = () => {
        fetchUsers();
    };

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <div>
                    <h2>Добро пожаловать, {currentUser?.username || 'Гость'}!</h2>
                    <p style={{ color: '#666', marginTop: '5px' }}>
                        Данные загружены с сервера: <code>{API_URL}/table</code>
                    </p>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button
                        onClick={handleRefresh}
                        className="logout-button"
                        style={{ background: '#3498db' }}
                        disabled={loading}
                    >
                        {loading ? 'Обновление...' : 'Обновить список'}
                    </button>
                    <button onClick={handleLogoutAndRefresh} className="logout-button">
                        Выйти
                    </button>
                </div>
            </div>

            {error && (
                <div className="error-message" style={{ marginBottom: '20px' }}>
                    {error}
                    <button
                        onClick={fetchUsers}
                        style={{
                            marginLeft: '10px',
                            background: 'transparent',
                            border: '1px solid white',
                            color: 'white',
                            padding: '5px 10px',
                            borderRadius: '4px'
                        }}
                    >
                        Повторить
                    </button>
                </div>
            )}

            <div className="dashboard-content">
                <div className="user-info-card">
                    <h3>Статистика системы</h3>
                    <p><strong>Всего пользователей:</strong> {stats.total}</p>
                    <p><strong>Онлайн сейчас:</strong> {stats.online}</p>
                    <p><strong>Ваш статус:</strong> <span className="online-status">🟢 Онлайн</span></p>
                    <p><strong>ID вашего сеанса:</strong> {currentUser?.id || 'неизвестно'}</p>

                    <div style={{ marginTop: '20px', padding: '15px', background: '#f8f9fa', borderRadius: '8px' }}>
                        <h4>Информация о сервере</h4>
                        <p><strong>Эндпоинт:</strong> GET /table</p>
                        <p><strong>Статус:</strong> {loading ? 'Загрузка...' : 'Данные получены'}</p>
                        <p><strong>Последнее обновление:</strong> {new Date().toLocaleTimeString()}</p>
                    </div>
                </div>

                <div className="user-list-section">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        <h3>Список пользователей (с сервера)</h3>
                        <span className="online-status">
              {loading ? '⏳ Загрузка...' : `✅ Загружено: ${users.length}`}
            </span>
                    </div>

                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '40px' }}>
                            <div className="loading-spinner"></div>
                            <p>Загрузка данных с сервера...</p>
                        </div>
                    ) : (
                        <UserList users={users} />
                    )}

                    <div style={{ marginTop: '20px', fontSize: '14px', color: '#666' }}>
                        <p><strong>Примечание:</strong> Данные хранятся в памяти сервера Node.js и обновляются при перезагрузке.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;