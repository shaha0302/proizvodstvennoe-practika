<template>
  <div class="auth-container">
    <!-- Главная карточка формы входа с обновленным стеклянным эффектом -->
    <div class="auth-card">
      <div class="auth-header">
        <h2>Вход</h2>
        <p>Добро пожаловать обратно!</p>
      </div>
      
      <div class="auth-body">
        <!-- Поле для ввода логина -->
        <div class="field">
          <label>Логин</label>
          <input type="text" v-model="loginInput" placeholder="Введите ваш логин" class="form-control" >
        </div>
        
        <!-- Поле для ввода пароля -->
        <div class="field">
          <label>Пароль</label>
          <input type="password" v-model="passwordInput" placeholder="Введите пароль" class="form-control" >
        </div>
        
        <!-- Кнопка, которая запускает функцию проверки (authUser) -->
        <button @click="authUser" class="btn-login-submit">Войти</button>
        
        <!-- Блок для вывода ошибки, если данные неверные (перекрашен в неоновый красный) -->
        <p v-if="errorMessage" class="error-bubble">
          {{ errorMessage }}
        </p>
        
        <!-- Ссылка для перехода на страницу регистрации -->
        <div class="auth-footer">
          Нет аккаунта? 
          <router-link :to="{ name: 'Registor' }" class="link">Зарегистрироваться</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useUsers } from '../composable/useUsers';
import { useRouter } from 'vue-router';

// Подключаем доступ к списку пользователей и функцию установки текущего юзера
const { users, setUser } = useUsers();
// Подключаем инструмент для перехода между страницами
const router = useRouter();

// Создаем реактивные переменные для хранения того, что пишет пользователь
const loginInput = ref('');
const passwordInput = ref('');
const errorMessage = ref('');

// Главная функция входа (без стрелочного синтаксиса)
function authUser() {
  // Сначала очищаем текст старой ошибки
  errorMessage.value = '';
  
  // Ищем пользователя в нашем списке (массиве)
  // Используем обычную анонимную функцию внутри find
  const user = users.value.find(function(u) {
    // Проверяем, совпадает ли логин и пароль с тем, что ввели в поля
    return u.login === loginInput.value && u.password === passwordInput.value;
  });
  
  // Если пользователь найден (объект существует)
  if (user) {
    // Сообщаем системе, что этот пользователь теперь "главный" (вошел)
    setUser(user);
    // Перенаправляем его на главную страницу
    router.push({ name: 'home' });
  } 
  // Если пользователь НЕ найден
  else {
    // Выводим текст ошибки на экран
    errorMessage.value = 'Неверный логин или пароль';
  }
}
</script>

<style scoped>
/* Центрирование карточки авторизации на темном ИТ-фоне */
.auth-container {
  background-color: #0f111a;
  min-height: 80vh; /* Занимает высоту основного контента */
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  font-family: system-ui, -apple-system, sans-serif;
}

/* Карточка входа с эффектом матового стекла (Glassmorphism) */
.auth-card {
  background: rgba(26, 29, 41, 0.75);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  padding: 40px;
  width: 100%;
  max-width: 420px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4), 0 0 1px rgba(0, 242, 254, 0.1);
  box-sizing: border-box;
}

/* Заголовки */
.auth-header {
  text-align: center;
  margin-bottom: 30px;
}

.auth-header h2 {
  font-size: 2.2rem;
  color: #ffffff;
  margin: 0 0 8px 0;
  font-weight: 700;
  letter-spacing: -0.5px;
}

.auth-header p {
  color: #64748b;
  font-size: 0.95rem;
  margin: 0;
}

/* Поля ввода формы */
.auth-body {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.field label {
  color: #94a3b8;
  font-size: 0.85rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* Стилизация текстовых инпутов под Hi-Tech */
.form-control {
  width: 100%;
  padding: 14px 16px;
  background-color: #12141c;
  border: 1px solid #2e3446;
  border-radius: 8px;
  color: #ffffff;
  font-size: 1rem;
  outline: none;
  box-sizing: border-box;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.form-control::placeholder {
  color: #475569;
}

.form-control:focus {
  border-color: #00f2fe;
  box-shadow: 0 0 10px rgba(0, 242, 254, 0.15);
}

/* Кнопка отправки формы входа */
.btn-login-submit {
  width: 100%;
  padding: 14px;
  background: linear-gradient(45deg, #00f2fe, #4facfe);
  color: #0f111a;
  border: none;
  border-radius: 8px;
  font-weight: 700;
  font-size: 1rem;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s, opacity 0.2s;
  margin-top: 10px;
}

.btn-login-submit:hover {
  box-shadow: 0 0 15px rgba(0, 242, 254, 0.4);
  opacity: 0.95;
}

.btn-login-submit:active {
  transform: scale(0.98);
}

/* Всплывающее уведомление об ошибке (неоновый красный/розовый акцент) */
.error-bubble {
  background-color: rgba(255, 71, 87, 0.1);
  border: 1px solid #ff4757;
  color: #ff4757;
  padding: 12px;
  border-radius: 8px;
  font-size: 0.9rem;
  text-align: center;
  margin: 5px 0 0 0;
  font-weight: 500;
  box-shadow: 0 0 10px rgba(255, 71, 87, 0.15);
}

/* Ссылка на регистрацию в подвале карточки */
.auth-footer {
  text-align: center;
  font-size: 0.9rem;
  color: #64748b;
  margin-top: 10px;
}

.auth-footer .link {
  color: #00f2fe;
  text-decoration: none;
  font-weight: 600;
  transition: text-shadow 0.2s, color 0.2s;
  margin-left: 5px;
}

.auth-footer .link:hover {
  color: #4facfe;
  text-shadow: 0 0 8px rgba(0, 242, 254, 0.3);
}
</style>
