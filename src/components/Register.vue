<template>
  <div class="auth-container">
    <!-- Главная карточка формы регистрации с эффектом матового стекла -->
    <div class="auth-card">
      <div class="auth-header">
        <h2>Регистрация</h2>
        <p>Создайте аккаунт, чтобы управлять покупками</p>
      </div>
      
      <form class="auth-body" @submit.prevent="validateForm" novalidate>
        <!-- Поле Логин -->
        <div class="field">
          <label>Логин</label>
          <input type="text" name="userLogin" v-model="userLogin" required placeholder="Только латиница" class="form-control" >
          <!-- Красный неоновый текст ошибки -->
          <div class="error-text">{{ errorLogin }}</div>
        </div>

        <!-- Поле Email -->
        <div class="field">
          <label>Email</label>
          <input type="email" name="userEmail" v-model="userEmail" required placeholder="example@mail.com" class="form-control" >
          <div class="error-text">{{ errorEmail }}</div>
        </div>

        <!-- Поле Телефон -->
        <div class="field">
          <label>Номер телефона</label>
          <input type="tel" name="userPhone" v-model="userPhone" required placeholder="+7 (___) ___-__-__" class="form-control" >
          <div class="error-text">{{ errorPhone }}</div>
        </div>

        <!-- Поле ... -->
        <div class="field">
          <label>Адрес доставки</label>
          <input type="text" name="userAddress" v-model="userAddress" required placeholder="Город, улица, дом" class="form-control" >
          <div class="error-text">{{ errorAddress }}</div>
        </div>

        <!-- Поле Пароль -->
        <div class="field">
          <label>Пароль</label>
          <input type="password" name="userPassword" v-model="userPassword" required minlength="8" placeholder="Минимум 8 символов" class="form-control" >
          <div class="error-text">{{ errorPassword }}</div>
        </div>

        <!-- Чекбокс Админа в ИТ-стиле -->
        <div class="field checkbox-field">
          <label class="checkbox-label">
            <input type="checkbox" v-model="isAdmin" class="custom-checkbox">
            <span>Стать администратором</span>
          </label>
        </div>

        <!-- Кнопка регистрации с градиентом -->
        <button type="submit" class="btn-reg-submit">Зарегистрироваться</button>
        
        <div class="auth-footer">
          Уже есть аккаунт? 
          <router-link :to="{ name: 'Login' }" class="link">Войти</router-link>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useUsers } from '../composable/useUsers';
import { useRouter } from 'vue-router';

const { users, setUser, saveToStorage } = useUsers();
const router = useRouter();

// Поля формы
const userLogin = ref('');
const userEmail = ref('');
const userPhone = ref('');
const userAddress = ref('');
const userPassword = ref('');
const isAdmin = ref(false);

// Ошибки для каждого поля
const errorLogin = ref('');
const errorEmail = ref('');
const errorPhone = ref('');
const errorAddress = ref('');
const errorPassword = ref('');

function validateForm(e) {
  // Очистка всех ошибок
  errorLogin.value = '';
  errorEmail.value = '';
  errorPhone.value = '';
  errorAddress.value = '';
  errorPassword.value = '';

  const form = e.target;
  let pass = true;

  // Валидация логина
  if (!userLogin.value.trim()) {
    errorLogin.value = 'Введите логин';
    pass = false;
  }

  // Валидация Email
  if (!form.userEmail.validity.valid) {
    errorEmail.value = 'Введите корректный Email';
    pass = false;
  }

  // Валидация Телефона
  if (!userPhone.value.trim()) {
    errorPhone.value = 'Введите номер телефона';
    pass = false;
  }

  // Валидация Адреса
  if (!userAddress.value.trim()) {
    errorAddress.value = 'Введите адрес доставки';
    pass = false;
  }

  // Валидация Пароля
  if (!form.userPassword.validity.valid) {
    errorPassword.value = 'Минимум 8 символов';
    pass = false;
  }

  // Проверка уникальности логина (без стрелок)
  const exists = users.value.find(function(u) {
    return u.login === userLogin.value;
  });

  if (exists) {
    errorLogin.value = 'Этот логин уже занят';
    pass = false;
  }

  if (pass) {
    const newUser = {
      id: Date.now(),
      name: userLogin.value,
      login: userLogin.value,
      password: userPassword.value,
      email: userEmail.value,
      phone: userPhone.value,
      address: userAddress.value,
      admin: isAdmin.value
    };

    users.value.push(newUser);
    saveToStorage();
    setUser(newUser);
    router.push({ name: 'home' });
  }
}
</script>

<style scoped>
/* Центрирование карточки регистрации на темном ИТ-фоне */
.auth-container {
  background-color: #0f111a;
  min-height: 90vh; /* Увеличена высота, так как полей больше */
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  font-family: system-ui, -apple-system, sans-serif;
  box-sizing: border-box;
}

/* Карточка регистрации с эффектом Glassmorphism */
.auth-card {
  background: rgba(26, 29, 41, 0.75);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  padding: 40px;
  width: 100%;
  max-width: 460px; /* Немного шире, чтобы длинные инпуты смотрелись гармонично */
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

/* Форма */
.auth-body {
  display: flex;
  flex-direction: column;
  gap: 18px; /* Оптимальный отступ между полями */
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field label {
  color: #94a3b8;
  font-size: 0.85rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* Стилизация текстовых инпутов */
.form-control {
  width: 100%;
  padding: 12px 16px;
  background-color: #12141c;
  border: 1px solid #2e3446;
  border-radius: 8px;
  color: #ffffff;
  font-size: 0.95rem;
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

/* Ошибки валидации под каждым полем */
.error-text {
  color: #ff4757;
  font-size: 0.8rem;
  min-height: 16px; /* Чтобы верстка не прыгала при появлении ошибки */
  font-weight: 500;
  padding-left: 2px;
}

/* Стилизация блока чекбокса администратора */
.checkbox-field {
  flex-direction: row;
  align-items: center;
  margin: 5px 0;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  color: #e2e8f0 !important;
  font-size: 0.95rem !important;
  text-transform: none !important;
  letter-spacing: normal !important;
}

/* Стилизация самого чекбокса */
.custom-checkbox {
  accent-color: #00f2fe; /* Перекрашивает стандартную галочку в цвет неона */
  width: 16px;
  height: 16px;
  cursor: pointer;
}

/* Кнопка отправки формы */
.btn-reg-submit {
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

.btn-reg-submit:hover {
  box-shadow: 0 0 15px rgba(0, 242, 254, 0.4);
  opacity: 0.95;
}

.btn-reg-submit:active {
  transform: scale(0.98);
}

/* Подвал карточки */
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
