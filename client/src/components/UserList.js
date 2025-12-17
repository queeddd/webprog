import React from 'react';

const UserList = ({ users }) => {
    if (!users || users.length === 0) {
        return (
            <div className="no-users">
                <h4>📭 Нет данных о пользователях</h4>
                <p>Список пользователей пуст или данные не загружены.</p>
                <p style={{ fontSize: '12px', color: '#999' }}>
                    Возможно, требуется авторизация или сервер недоступен.
                </p>
            </div>
        );
    }

    return (
        <div className="user-list-container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <h3>Зарегистрированные пользователи (с сервера)</h3>
                <span style={{
                    background: '#2c3e50',
                    color: 'white',
                    padding: '5px 10px',
                    borderRadius: '20px',
                    fontSize: '14px',
                    fontWeight: 'bold'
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
                  📅 Зарегистрирован: {new Date(user.registeredAt).toLocaleDateString('ru-RU')}
                </span>
                            )}
                        </div>
                        <span className={`user-status ${user.isOnline ? 'online' : ''}`}>
              {user.isOnline ? '🟢 Онлайн' : '⚫ Офлайн'}
                            {user.isOnline && <span style={{ fontSize: '10px', display: 'block' }}>активен</span>}
            </span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default UserList;