import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import UserList from './UserList';
import axios from 'axios';
import '../auth.css';

const Dashboard = ({ currentUser, onLogout }) => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [stats, setStats] = useState({ total: 0, online: 0 });
    const [sessionInfo, setSessionInfo] = useState(null);
    const navigate = useNavigate();

    const API_URL = 'http://localhost:5000';

    // Загружаем данные при монтировании компонента
    useEffect(() => {
        fetchUsers();
        fetchSessionInfo();
    }, []);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            setError('');
            const response = await axios.get(`${API_URL}/table`, {
                withCredentials: true // ОБЯЗАТЕЛЬНО для сессий!
            });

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

            // Если ошибка 401 - пользователь не авторизован
            if (err.response && err.response.status === 401) {
                setError('❌ Сессия истекла или требуется повторная авторизация');
                // Автоматически перенаправляем на страницу входа через 2 секунды
                setTimeout(() => {
                    onLogout();
                    navigate('/auth');
                }, 2000);
            } else if (err.response) {
                setError(`Ошибка ${err.response.status}: ${err.response.data.message || 'Ошибка сервера'}`);
            } else {
                setError('Ошибка соединения с сервером');
            }
        } finally {
            setLoading(false);
        }
    };

    const fetchSessionInfo = async () => {
        try {
            const response = await axios.get(`${API_URL}/session-info`, {
                withCredentials: true
            });
            setSessionInfo(response.data);
        } catch (err) {
            console.log('Не удалось получить информацию о сессии');
        }
    };

    const handleLogout = async () => {
        try {
            await axios.post(`${API_URL}/logout`, {}, {
                withCredentials: true
            });
            onLogout();
            navigate('/auth');
        } catch (err) {
            console.error('Ошибка при выходе:', err);
            // Даже если ошибка, разлогиниваем на фронтенде
            onLogout();
            navigate('/auth');
        }
    };

    const handleRefresh = () => {
        fetchUsers();
        fetchSessionInfo();
    };

    const checkAuthStatus = async () => {
        try {
            const response = await axios.get(`${API_URL}/check-auth`, {
                withCredentials: true
            });
            if (!response.data.isAuthenticated) {
                setError('Сессия недействительна. Пожалуйста, войдите снова.');
                setTimeout(() => {
                    onLogout();
                    navigate('/auth');
                }, 2000);
            }
        } catch (err) {
            console.error('Ошибка проверки авторизации:', err);
        }
    };

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <div>
                    <h2>Панель управления</h2>
                    <p className="welcome-message">
                        Добро пожаловать, <strong>{currentUser?.username}</strong>!
                        {sessionInfo && (
                            <span style={{ fontSize: '12px', color: '#666', marginLeft: '10px' }}>
                (Session ID: {sessionInfo.sessionId?.substring(0, 10)}...)
              </span>
                        )}
                    </p>
                </div>
                <div className="dashboard-actions">
                    <button
                        onClick={handleRefresh}
                        className="logout-button"
                        style={{ background: '#3498db' }}
                        disabled={loading}
                    >
                        {loading ? '🔄 Загрузка...' : '🔄 Обновить'}
                    </button>
                    <button
                        onClick={checkAuthStatus}
                        className="logout-button"
                        style={{ background: '#f39c12' }}
                    >
                        🔍 Проверить сессию
                    </button>
                    <button onClick={handleLogout} className="logout-button">
                        🚪 Выйти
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
                            borderRadius: '4px',
                            cursor: 'pointer'
                        }}
                    >
                        Повторить
                    </button>
                </div>
            )}

            <div className="dashboard-content">
                <div className="user-info-card">
                    <h3>📊 Статистика системы</h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                        <div>
                            <p><strong>Всего пользователей:</strong></p>
                            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#2c3e50' }}>{stats.total}</p>
                        </div>
                        <div>
                            <p><strong>Онлайн сейчас:</strong></p>
                            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#27ae60' }}>{stats.online}</p>
                        </div>
                    </div>

                    <p><strong>👤 Ваш профиль:</strong></p>
                    <p>• Имя: {currentUser?.username}</p>
                    <p>• Email: {currentUser?.email || 'не указан'}</p>
                    <p>• ID: {currentUser?.id}</p>
                    <p>• Статус: <span className="online-status">🟢 Онлайн (сессия активна)</span></p>

                    <div className="server-info">
                        <h4>🔐 Информация о сессии</h4>
                        <p><strong>Сессия создана:</strong> {sessionInfo?.session?.cookie?.originalMaxAge ? 'Да' : 'Нет'}</p>
                        <p><strong>Время жизни:</strong> {sessionInfo?.session?.cookie?.maxAge ? Math.round(sessionInfo.session.cookie.maxAge / 1000 / 60) + ' мин' : 'неизвестно'}</p>
                        <p><strong>Куки отправлены:</strong> {sessionInfo?.sessionCookie ? '✅ Да' : '❌ Нет'}</p>
                    </div>
                </div>

                <div className="user-list-section">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        <h3>👥 Список пользователей (защищенный эндпоинт)</h3>
                        <span className="online-status">
              {loading ? '⏳ Загрузка с сервера...' : `✅ Данные с GET /table`}
            </span>
                    </div>

                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '40px' }}>
                            <div className="loading-spinner"></div>
                            <p>Загрузка данных с защищенного эндпоинта...</p>
                            <p style={{ fontSize: '12px', color: '#666' }}>
                                Отправляется session cookie для аутентификации
                            </p>
                        </div>
                    ) : (
                        <UserList users={users} />
                    )}

                    <div style={{ marginTop: '20px', padding: '15px', background: '#e8f4fd', borderRadius: '8px' }}>
                        <p><strong>💡 Как работают сессии:</strong></p>
                        <p>1. При входе сервер создает сессию и отправляет session ID в httpOnly куки</p>
                        <p>2. При каждом запросе к /table браузер автоматически отправляет куки</p>
                        <p>3. Сервер проверяет session ID и разрешает доступ к данным</p>
                        <p>4. При выходе сессия уничтожается на сервере</p>
                    </div>
                </div>
            </div>

            <div className="dashboard-footer">
                <p>Текущее время: {new Date().toLocaleTimeString()}</p>
                <p><small>Сессии хранятся в памяти сервера. При перезапуске сервера все сессии сбросятся.</small></p>
            </div>
        </div>
    );
};

export default Dashboard;