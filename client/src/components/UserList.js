import React from 'react';

const UserList = ({ users }) => {
    if (!users || users.length === 0) {
        return (
            <div className="no-users">
                <h4>Нет данных о пользователях</h4>
                <p>Список пользователей пуст или данные не загружены.</p>
                <p style={{ fontSize: '12px', color: '#999' }}>
                    Проверьте подключение к серверу или попробуйте обновить страницу.
                </p>
            </div>
        );
    }

    return (
        <div className="user-list-container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <h3>Зарегистрированные пользователи</h3>
                <span style={{
                    background: '#e8f4fd',
                    color: '#3498db',
                    padding: '5px 10px',
                    borderRadius: '20px',
                    fontSize: '14px'
                }}>
          Всего: {users.length}
        </span>
            </div>
            <ul className="user-list">
                {users.map((user, index) => (
                    <li key={user.id || index} className="user-item">
                        <div className="user-info">
              <span className="user-username">
                {user.username}
                  {user.id === 1 && <span style={{ marginLeft: '8px', fontSize: '12px', color: '#e74c3c' }}>👑 Админ</span>}
              </span>
                            {user.email && <span className="user-email">{user.email}</span>}
                            {user.registeredAt && (
                                <span style={{ fontSize: '12px', color: '#95a5a6', marginTop: '3px' }}>
                  Зарегистрирован: {new Date(user.registeredAt).toLocaleDateString()}
                </span>
                            )}
                        </div>
                        <span className={`user-status ${user.isOnline ? 'online' : ''}`}>
              {user.isOnline ? '🟢 Онлайн' : '⚫ Офлайн'}
            </span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default UserList;