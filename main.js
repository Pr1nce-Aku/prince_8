// Эмуляция удалённой базы данных
let usersDB = [
    { id: 1, name: "Иван Петров", age: 28, email: "ivan@example.com" },
    { id: 2, name: "Мария Сидорова", age: 34, email: "maria@example.com" },
    { id: 3, name: "Алексей Иванов", age: 22, email: "alex@example.com" },
    { id: 4, name: "Елена Кузнецова", age: 41, email: "elena@example.com" },
    { id: 5, name: "Дмитрий Смирнов", age: 29, email: "dmitry@example.com" }
];

// Переменные для управления состоянием
let currentUserIdToDelete = null;

// DOM элементы
const usersTableBody = document.getElementById('users-table-body');
const searchInput = document.getElementById('search-input');
const refreshBtn = document.getElementById('refresh-btn');
const addUserForm = document.getElementById('add-user-form');
const editUserForm = document.getElementById('edit-user-form');
const clearEditFormBtn = document.getElementById('clear-edit-form');
const deleteModal = document.getElementById('delete-modal');
const confirmDeleteBtn = document.getElementById('confirm-delete');
const cancelDeleteBtn = document.getElementById('cancel-delete');
const demoDataBtn = document.getElementById('demo-data-btn');
const addResult = document.getElementById('add-result');
const editResult = document.getElementById('edit-result');
const tableCount = document.getElementById('table-count');

// Функция для отображения пользователей в таблице
function renderUsersTable(users = usersDB) {
    usersTableBody.innerHTML = '';
    
    if (users.length === 0) {
        usersTableBody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; padding: 40px; color: #7f8c8d;">
                    <i class="fas fa-users" style="font-size: 2rem; margin-bottom: 10px; display: block;"></i>
                    <p>Пользователи не найдены</p>
                </td>
            </tr>
        `;
        tableCount.textContent = `Найдено пользователей: 0`;
        return;
    }
    
    users.forEach(user => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.age}</td>
            <td>${user.email}</td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn edit-btn" data-id="${user.id}">
                        <i class="fas fa-edit"></i> Изменить
                    </button>
                    <button class="action-btn delete-btn" data-id="${user.id}">
                        <i class="fas fa-trash-alt"></i> Удалить
                    </button>
                </div>
            </td>
        `;
        usersTableBody.appendChild(row);
    });
    
    tableCount.textContent = `Найдено пользователей: ${users.length}`;
    
    // Добавляем обработчики событий для кнопок в таблице
    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', () => fillEditForm(parseInt(btn.getAttribute('data-id'))));
    });
    
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', () => openDeleteModal(parseInt(btn.getAttribute('data-id'))));
    });
}

// Функция для заполнения формы редактирования
function fillEditForm(userId) {
    const user = usersDB.find(u => u.id === userId);
    if (user) {
        document.getElementById('edit-id').value = user.id;
        document.getElementById('edit-name').value = user.name;
        document.getElementById('edit-age').value = user.age;
        document.getElementById('edit-email').value = user.email;
        
        editResult.textContent = '';
        editResult.style.backgroundColor = '';
        editResult.style.color = '';
    }
}

// Функция для открытия модального окна удаления
function openDeleteModal(userId) {
    const user = usersDB.find(u => u.id === userId);
    if (user) {
        currentUserIdToDelete = userId;
        document.getElementById('delete-message').textContent = 
            `Вы действительно хотите удалить пользователя "${user.name}" (ID: ${user.id})?`;
        deleteModal.style.display = 'flex';
    }
}

// Функция для выполнения поиска
function performSearch() {
    const searchTerm = searchInput.value.toLowerCase();
    
    if (!searchTerm.trim()) {
        renderUsersTable();
        return;
    }
    
    const filteredUsers = usersDB.filter(user => 
        user.name.toLowerCase().includes(searchTerm) ||
        user.email.toLowerCase().includes(searchTerm) ||
        user.id.toString().includes(searchTerm) ||
        user.age.toString().includes(searchTerm)
    );
    
    renderUsersTable(filteredUsers);
}

// Функция для добавления пользователя
function addUser(name, age, email) {
    // Эмуляция отправки на сервер
    const newId = usersDB.length > 0 ? Math.max(...usersDB.map(u => u.id)) + 1 : 1;
    const newUser = {
        id: newId,
        name: name,
        age: parseInt(age),
        email: email
    };
    
    // Эмуляция задержки сети
    setTimeout(() => {
        usersDB.push(newUser);
        renderUsersTable();
        
        // Показать сообщение об успехе
        addResult.textContent = `Пользователь "${name}" успешно добавлен!`;
        addResult.style.backgroundColor = '#d4edda';
        addResult.style.color = '#155724';
        
        // Очистить форму
        addUserForm.reset();
        
        // Скрыть сообщение через 3 секунды
        setTimeout(() => {
            addResult.textContent = '';
            addResult.style.backgroundColor = '';
            addResult.style.color = '';
        }, 3000);
    }, 500);
}

// Функция для обновления пользователя
function updateUser(id, name, age, email) {
    // Эмуляция отправки на сервер
    const index = usersDB.findIndex(user => user.id === parseInt(id));
    
    if (index === -1) {
        editResult.textContent = `Пользователь с ID ${id} не найден!`;
        editResult.style.backgroundColor = '#f8d7da';
        editResult.style.color = '#721c24';
        return;
    }
    
    // Эмуляция задержки сети
    setTimeout(() => {
        usersDB[index] = {
            id: parseInt(id),
            name: name,
            age: parseInt(age),
            email: email
        };
        
        renderUsersTable();
        
        // Показать сообщение об успехе
        editResult.textContent = `Данные пользователя "${name}" успешно обновлены!`;
        editResult.style.backgroundColor = '#d4edda';
        editResult.style.color = '#155724';
        
        // Скрыть сообщение через 3 секунды
        setTimeout(() => {
            editResult.textContent = '';
            editResult.style.backgroundColor = '';
            editResult.style.color = '';
        }, 3000);
    }, 500);
}

// Функция для удаления пользователя
function deleteUser(userId) {
    // Эмуляция отправки на сервер
    const index = usersDB.findIndex(user => user.id === userId);
    
    if (index === -1) return;
    
    const userName = usersDB[index].name;
    
    // Эмуляция задержки сети
    setTimeout(() => {
        usersDB.splice(index, 1);
        renderUsersTable();
        
        // Показать уведомление об удалении
        showNotification(`Пользователь "${userName}" успешно удалён!`, 'success');
    }, 500);
}

// Функция для показа уведомлений
function showNotification(message, type = 'info') {
    // Создаем элемент уведомления
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
        <button class="notification-close"><i class="fas fa-times"></i></button>
    `;
    
    // Стили для уведомления
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background-color: ${type === 'success' ? '#d4edda' : '#f8d7da'};
        color: ${type === 'success' ? '#155724' : '#721c24'};
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 1001;
        max-width: 400px;
        animation: slideIn 0.3s ease-out;
    `;
    
    // Анимация появления
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    // Добавляем уведомление на страницу
    document.body.appendChild(notification);
    
    // Обработчик закрытия уведомления
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Автоматическое закрытие через 5 секунд
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Функция для загрузки демо-данных
function loadDemoData() {
    usersDB = [
        { id: 1, name: "Иван Петров", age: 28, email: "ivan@example.com" },
        { id: 2, name: "Мария Сидорова", age: 34, email: "maria@example.com" },
        { id: 3, name: "Алексей Иванов", age: 22, email: "alex@example.com" },
        { id: 4, name: "Елена Кузнецова", age: 41, email: "elena@example.com" },
        { id: 5, name: "Дмитрий Смирнов", age: 29, email: "dmitry@example.com" },
        { id: 6, name: "Ольга Фёдорова", age: 31, email: "olga@example.com" },
        { id: 7, name: "Сергей Васильев", age: 45, email: "sergey@example.com" },
        { id: 8, name: "Наталья Павлова", age: 27, email: "natalya@example.com" }
    ];
    
    renderUsersTable();
    showNotification('Демо-данные успешно загружены!', 'success');
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    // Загружаем начальные данные
    renderUsersTable();
    
    // Обработчик поиска
    searchInput.addEventListener('input', performSearch);
    
    // Обработчик кнопки обновления
    refreshBtn.addEventListener('click', () => {
        // Эмуляция обновления данных с сервера
        refreshBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Обновление...';
        refreshBtn.disabled = true;
        
        setTimeout(() => {
            renderUsersTable();
            refreshBtn.innerHTML = '<i class="fas fa-sync-alt"></i> Обновить данные';
            refreshBtn.disabled = false;
            showNotification('Данные успешно обновлены!', 'success');
        }, 800);
    });
    
    // Обработчик формы добавления пользователя
    addUserForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const age = document.getElementById('age').value.trim();
        const email = document.getElementById('email').value.trim();
        
        if (!name || !age || !email) {
            addResult.textContent = 'Пожалуйста, заполните все поля!';
            addResult.style.backgroundColor = '#f8d7da';
            addResult.style.color = '#721c24';
            return;
        }
        
        addUser(name, age, email);
    });
    
    // Обработчик формы редактирования пользователя
    editUserForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const id = document.getElementById('edit-id').value.trim();
        const name = document.getElementById('edit-name').value.trim();
        const age = document.getElementById('edit-age').value.trim();
        const email = document.getElementById('edit-email').value.trim();
        
        if (!id || !name || !age || !email) {
            editResult.textContent = 'Пожалуйста, заполните все поля!';
            editResult.style.backgroundColor = '#f8d7da';
            editResult.style.color = '#721c24';
            return;
        }
        
        updateUser(id, name, age, email);
    });
    
    // Обработчик кнопки очистки формы редактирования
    clearEditFormBtn.addEventListener('click', () => {
        editUserForm.reset();
        editResult.textContent = '';
        editResult.style.backgroundColor = '';
        editResult.style.color = '';
    });
    
    // Обработчики модального окна удаления
    confirmDeleteBtn.addEventListener('click', () => {
        if (currentUserIdToDelete) {
            deleteUser(currentUserIdToDelete);
            deleteModal.style.display = 'none';
            currentUserIdToDelete = null;
        }
    });
    
    cancelDeleteBtn.addEventListener('click', () => {
        deleteModal.style.display = 'none';
        currentUserIdToDelete = null;
    });
    
    // Обработчик кнопки демо-данных
    demoDataBtn.addEventListener('click', loadDemoData);
    
    // Закрытие модального окна при клике вне его
    window.addEventListener('click', (e) => {
        if (e.target === deleteModal) {
            deleteModal.style.display = 'none';
            currentUserIdToDelete = null;
        }
    });
    
    // Имитация подключения к БД
    const statusIndicator = document.getElementById('status-indicator');
    const statusText = document.getElementById('status-text');
    
    // Эмуляция случайных изменений статуса подключения
    setInterval(() => {
        // 95% времени показываем "Подключено", 5% - "Потеряно соединение"
        if (Math.random() < 0.95) {
            statusIndicator.className = 'status-indicator active';
            statusText.textContent = 'Подключено к PostgreSQL (192.168.1.100:5432)';
            statusText.style.color = '';
        } else {
            statusIndicator.className = 'status-indicator';
            statusIndicator.style.backgroundColor = '#e74c3c';
            statusText.textContent = 'Потеряно соединение с БД. Попытка переподключения...';
            statusText.style.color = '#e74c3c';
            
            // Через 2 секунды восстанавливаем подключение
            setTimeout(() => {
                statusIndicator.className = 'status-indicator active';
                statusText.textContent = 'Подключено к PostgreSQL (192.168.1.100:5432)';
                statusText.style.color = '';
            }, 2000);
        }
    }, 8000);
});