<template>
  <div class="not-found-page">
    <div class="not-found-card">
      <!-- Большой неоновый индикатор ошибки -->
      <h1 class="error-code">404</h1>
      
      <!-- Текст меняется в зависимости от причины -->
      <p v-if="isAuthError" class="error-message">Для просмотра корзины необходимо авторизоваться.</p>
      <p v-else class="error-message">Упс! Страница не найдена или у вас нет к ней доступа.</p>
      
      <div class="actions">
        <!-- Кнопка логина видна ТОЛЬКО если это ошибка доступа -->
        <router-link 
          v-if="isAuthError" 
          :to="{ name: 'Login' }" 
          class="link login-link"
        >
          Войти в аккаунт
        </router-link>
        
        <!-- Обычная кнопка "На главную" (видна всегда) -->
        <router-link :to="{ name: 'home' }" class="link home-link">
          Вернуться на главную
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();

// Проверяем, есть ли в ссылке пометка ?reason=unauthorized
const isAuthError = computed(() => route.query.reason === 'unauthorized');
</script>

<style scoped>
/* Центрирование контента страницы ошибки на общем темном фоне */
.not-found-page {
  background-color: #0f111a;
  min-height: 80vh; /* Оптимально, чтобы не перекрывать шапку и подвал */
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  font-family: system-ui, -apple-system, sans-serif;
  box-sizing: border-box;
}

/* Стеклянная карточка для контента ошибки */
.not-found-card {
  background: rgba(26, 29, 41, 0.75);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  padding: 50px 40px;
  width: 100%;
  max-width: 480px;
  text-align: center;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4), 0 0 1px rgba(255, 71, 87, 0.1);
}

/* Код ошибки с алым неоновым свечением */
.error-code {
  font-size: 80px;
  font-weight: 900;
  color: #ff4757;
  margin: 0 0 15px 0;
  line-height: 1;
  letter-spacing: -2px;
  text-shadow: 0 0 20px rgba(255, 71, 87, 0.4);
}

/* Текст описания ошибки */
.error-message {
  color: #94a3b8;
  font-size: 1.1rem;
  line-height: 1.6;
  margin: 0 0 35px 0;
}

/* Блок кнопок навигации */
.actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
}

/* Общий базовый стиль для ссылок-кнопок */
.link {
  display: block;
  width: 100%;
  padding: 14px;
  font-weight: 700;
  font-size: 1rem;
  text-decoration: none;
  border-radius: 8px;
  box-sizing: border-box;
  transition: transform 0.2s, box-shadow 0.2s, background-color 0.2s, color 0.2s;
}

/* Стили для кнопки логина (бирюзовый неоновый градиент) */
.login-link {
  background: linear-gradient(45deg, #00f2fe, #4facfe);
  color: #0f111a;
  border: none;
}

.login-link:hover {
  box-shadow: 0 0 15px rgba(0, 242, 254, 0.4);
}

/* Стили для кнопки возврата на главную */
.home-link {
  background-color: transparent;
  color: #ffffff;
  border: 1px solid #2e3446;
}

.home-link:hover {
  border-color: #94a3b8;
  background-color: rgba(255, 255, 255, 0.02);
}

/* Микро-анимация клика для обеих кнопок */
.link:active {
  transform: scale(0.98);
}

/* Адаптивность для экранов мобильных устройств */
@media (max-width: 480px) {
  .not-found-card {
    padding: 40px 20px;
  }
  .error-code {
    font-size: 64px;
  }
}
</style>
