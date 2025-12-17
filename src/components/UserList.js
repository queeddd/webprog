import React from 'react';

const UserList = ({ users }) => {
    if (!users || users.length === 0) {
        return <div className="no-users">Нет пользователей для отображения</div>;
    }

    return (
        <div className="user-list-container">
            <h3>Список пользователей</h3>
            <ul className="user-list">
                {users.map((user, index) => (
                    <li key={index} className="user-item">
                        <div className="user-info">
                            <span className="user-username">{user.username}</span>
                            {user.email && <span className="user-email">{user.email}</span>}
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