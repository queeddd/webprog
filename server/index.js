const express = require('express');
const cors = require('cors');
const session = require('express-session');

// Создаем приложение Express
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: 'http://localhost:3000', // Только ваш React-клиент
    credentials: true // Разрешаем передачу куки
}));
app.use(express.json());

// Настройка сессий
app.use(session({
    secret: 'your-secret-key-change-this', // Секретный ключ для подписи сессии
    resave: false, // Не сохранять сессию, если она не изменилась
    saveUninitialized: false, // Не сохранять пустые сессии
    cookie: {
        secure: false, // true если HTTPS, для разработки false
        maxAge: 24 * 60 * 60 * 1000 // Время жизни куки - 1 день
    }
}));

// Временное "хранилище" данных
let users = [
    { id: 1, username: 'Алексей Петров', email: 'alex@example.com', isOnline: true, password: 'admin123' },
    { id: 2, username: 'Мария Иванова', email: 'maria@example.com', isOnline: false, password: 'password123' },
    { id: 3, username: 'Иван Сидоров', email: 'ivan@example.com', isOnline: true, password: 'qwerty' },
];

// Middleware для проверки аутентификации
const requireAuth = (req, res, next) => {
    if (req.session.userId) {
        next(); // Пользователь авторизован
    } else {
        res.status(401).json({
            success: false,
            message: 'Требуется авторизация'
        });
    }
};

// ========== ОБНОВЛЕННЫЕ ЭНДПОИНТЫ С СЕССИЯМИ ==========

// 1. GET /table — Теперь защищен сессией
app.get('/table', requireAuth, (req, res) => {
    console.log(`GET /table — Запрос от пользователя ID: ${req.session.userId}`);

    // Возвращаем список пользователей, но скрываем пароли
    const usersWithoutPasswords = users.map(user => {
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
    });

    res.json({
        success: true,
        message: 'Список пользователей успешно получен',
        data: usersWithoutPasswords,
        currentUser: req.session.username
    });
});

// 2. POST /login — Создаем сессию при входе
app.post('/login', (req, res) => {
    console.log('POST /login — Попытка входа:', req.body.username);

    const { username, password } = req.body;

    // Валидация
    if (!username || !password) {
        return res.status(400).json({
            success: false,
            message: 'Необходимо указать имя пользователя и пароль'
        });
    }

    // Ищем пользователя
    const user = users.find(u =>
        u.username.toLowerCase() === username.toLowerCase() &&
        u.password === password // В реальном приложении здесь было бы сравнение хэшей
    );

    if (!user) {
        return res.status(401).json({
            success: false,
            message: 'Неверное имя пользователя или пароль'
        });
    }

    // Создаем сессию
    req.session.userId = user.id;
    req.session.username = user.username;
    req.session.email = user.email;

    console.log(`Сессия создана для пользователя: ${user.username} (ID: ${user.id})`);

    // Обновляем статус пользователя
    user.isOnline = true;

    res.json({
        success: true,
        message: `Добро пожаловать, ${user.username}!`,
        user: {
            id: user.id,
            username: user.username,
            email: user.email,
            loginTime: new Date().toISOString()
        }
    });
});

// 3. POST /register — Создаем пользователя и сессию
app.post('/register', (req, res) => {
    console.log('POST /register — Попытка регистрации:', req.body.username);

    const { username, email, password } = req.body;

    // Валидация
    if (!username || !email || !password) {
        return res.status(400).json({
            success: false,
            message: 'Все поля обязательны для заполнения'
        });
    }

    if (password.length < 6) {
        return res.status(400).json({
            success: false,
            message: 'Пароль должен содержать минимум 6 символов'
        });
    }

    // Проверяем, не существует ли уже такой пользователь
    const existingUser = users.find(u =>
        u.username.toLowerCase() === username.toLowerCase() ||
        u.email.toLowerCase() === email.toLowerCase()
    );

    if (existingUser) {
        return res.status(409).json({
            success: false,
            message: 'Пользователь с таким именем или email уже существует'
        });
    }

    // Создаем нового пользователя
    const newUser = {
        id: Date.now(),
        username,
        email,
        password,
        isOnline: true,
        registeredAt: new Date().toISOString()
    };

    // Сохраняем пользователя
    users.push(newUser);

    // Создаем сессию
    req.session.userId = newUser.id;
    req.session.username = newUser.username;
    req.session.email = newUser.email;

    console.log(`Новый пользователь: ${username}. Сессия создана. Всего пользователей: ${users.length}`);

    res.status(201).json({
        success: true,
        message: 'Пользователь успешно зарегистрирован!',
        user: {
            id: newUser.id,
            username: newUser.username,
            email: newUser.email,
            registeredAt: newUser.registeredAt
        }
    });
});

// 4. НОВЫЙ ЭНДПОИНТ: GET /check-auth — Проверка авторизации
app.get('/check-auth', (req, res) => {
    if (req.session.userId) {
        res.json({
            success: true,
            isAuthenticated: true,
            user: {
                id: req.session.userId,
                username: req.session.username,
                email: req.session.email
            }
        });
    } else {
        res.json({
            success: true,
            isAuthenticated: false
        });
    }
});

// 5. НОВЫЙ ЭНДПОИНТ: POST /logout — Выход из системы
app.post('/logout', requireAuth, (req, res) => {
    const username = req.session.username;

    // Обновляем статус пользователя
    const user = users.find(u => u.id === req.session.userId);
    if (user) {
        user.isOnline = false;
    }

    // Уничтожаем сессию
    req.session.destroy(err => {
        if (err) {
            console.error('Ошибка при выходе:', err);
            return res.status(500).json({
                success: false,
                message: 'Ошибка при выходе из системы'
            });
        }

        console.log(`Пользователь ${username} вышел из системы`);

        res.json({
            success: true,
            message: 'Вы успешно вышли из системы'
        });
    });
});

// 6. НОВЫЙ ЭНДПОИНТ: GET /session-info — Информация о сессии (для отладки)
app.get('/session-info', (req, res) => {
    res.json({
        sessionId: req.sessionID,
        session: req.session,
        sessionCookie: req.headers.cookie
    });
});

// Корневой маршрут для проверки сервера
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Сервер авторизации с сессиями работает!',
        endpoints: {
            table: 'GET /table - получить список пользователей (требуется auth)',
            login: 'POST /login - вход пользователя',
            register: 'POST /register - регистрация пользователя',
            logout: 'POST /logout - выход из системы',
            checkAuth: 'GET /check-auth - проверка авторизации'
        },
        activeSessions: Object.keys(req.sessionStore.sessions || {}).length
    });
});

// Запускаем сервер
app.listen(PORT, () => {
    console.log(`✅ Сервер с сессиями запущен на http://localhost:${PORT}`);
    console.log(`📡 Доступные эндпоинты:`);
    console.log(`   GET  http://localhost:${PORT}/table (защищен)`);
    console.log(`   POST http://localhost:${PORT}/login`);
    console.log(`   POST http://localhost:${PORT}/register`);
    console.log(`   POST http://localhost:${PORT}/logout`);
    console.log(`   GET  http://localhost:${PORT}/check-auth`);
});