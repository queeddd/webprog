const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

let users = [
    { id: 1, username: 'Алексей Петров', email: 'alex@example.com', isOnline: true },
    { id: 2, username: 'Мария Иванова', email: 'maria@example.com', isOnline: false },
    { id: 3, username: 'Иван Сидоров', email: 'ivan@example.com', isOnline: true },
];

app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Сервер авторизации работает!',
        endpoints: {
            table: 'GET /table - получить список пользователей',
            login: 'POST /login - вход пользователя',
            register: 'POST /register - регистрация пользователя'
        },
        timestamp: new Date().toISOString()
    });
});

app.get('/table', (req, res) => {
    console.log('GET /table — Кто-то запросил список пользователей');
    res.json({
        success: true,
        message: 'Список пользователей успешно получен',
        data: users
    });
});

app.post('/login', (req, res) => {
    console.log('POST /login — Попытка входа:', req.body);

    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            success: false,
            message: 'Необходимо указать имя пользователя и пароль'
        });
    }

    const fakeUserFromDB = {
        id: Date.now(),
        username: username,
        email: `${username}@demo.com`,
        loginTime: new Date().toISOString()
    };

    res.json({
        success: true,
        message: `Добро пожаловать, ${username}!`,
        user: fakeUserFromDB
    });
});

app.post('/register', (req, res) => {
    console.log('POST /register — Попытка регистрации:', req.body);

    const { username, email, password } = req.body;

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

    const newUser = {
        id: Date.now(),
        username,
        email,
        isOnline: true,
        registeredAt: new Date().toISOString()
    };

    users.push(newUser);
    console.log(`Пользователь ${username} добавлен. Всего пользователей: ${users.length}`);

    res.status(201).json({
        success: true,
        message: 'Пользователь успешно зарегистрирован!',
        user: newUser
    });
});

app.listen(PORT, () => {
    console.log(`✅ Сервер запущен и слушает порт http://localhost:${PORT}`);
    console.log(`📡 Доступные эндпоинты:`);
    console.log(`   GET  http://localhost:${PORT}/table`);
    console.log(`   POST http://localhost:${PORT}/login`);
    console.log(`   POST http://localhost:${PORT}/register`);
});