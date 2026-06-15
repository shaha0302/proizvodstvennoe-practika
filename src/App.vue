<template>
  <!-- Главный контейнер всего приложения -->
  <div class="app">
    
    <!-- Шапка сайта (Header) с логотипом, меню и блоком пользователя -->
    <header class="header">
      
      <!-- Логотип магазина цифровой техники -->
      <div class="logo"><h4>КиберТех — Цифровая техника</h4></div>
      
      <!-- Главное меню навигации по сайту -->
      <nav class="nav">
        <!-- Ссылки для перехода между страницами (роутинг) -->
        <router-link :to="{ name: 'home' }" class="nav-link"><b>Главная</b></router-link>
        <router-link :to="{ name: 'Catalog'}" class="nav-link"><b>Каталог</b></router-link>
        
        <!-- Панель администратора. Отображается только если пользователь авторизован и имеет статус admin -->
        <router-link v-if="currentUser && currentUser.admin" to="/admin" class="nav-link" style="color: #ff007f;">
          <b>Админка</b>
        </router-link>
        
        <router-link to="/sales" class="nav-link"><b>Акции</b></router-link>
        <router-link to="/support" class="nav-link"><b>Поддержка</b></router-link>
        <router-link :to="{ name: 'Cart'}" class="nav-link"><b>Корзина</b></router-link>
        <router-link :to="{ name: 'Favorites'}" class="nav-link"><b>Избранное</b></router-link>
      </nav>
      
      <!-- Блок авторизации и действий пользователя -->
      <div class="user-actions">
        <!-- Кнопка выхода и имя: показываются, если пользователь залогинен и он не является обычным гостем -->
        <template v-if="currentUser && currentUser.name && currentUser.name !== 'guest'">
          <span style="color: #00f2fe; margin-right: 15px; font-weight: bold;">{{ currentUser.name }}</span>
          <button @click="logout" class="btn-exit btn-sm">Выйти</button>
        </template>
        
        <!-- Кнопка входа: показывается, если пользователь не авторизован (гость) -->
        <template v-else>
          <router-link :to="{ name: 'Login' }" class="btn-auth btn-sm">Войти</router-link>
        </template>
      </div>
    </header>

    <!-- Основная контентная область, куда динамически подгружаются компоненты страниц (динамический роутер) -->
    <main class="main section-content">
      <router-view></router-view>
    </main>

    <!-- Подвал сайта (Footer) с копирайтом, контактами и информационными ссылками -->
    <footer class="footer">
      <p>&copy; 2026 КиберТех. Все права защищены. Магазин цифровой и компьютерной техники.</p>
      <p>Контакты: support@cybertech.tech | Телефон: +7 (800) 555-35-35</p>
      
      <!-- Дополнительные навигационные ссылки в подвале -->
      <div class="footer-links">
        <router-link to="/" class="nav-link">О нас</router-link>
        <router-link to="/" class="nav-link">Условия использования</router-link>
        <router-link to="/" class="nav-link">Политика конфиденциальности</router-link>
      </div>
    </footer>

  </div>
</template>

<script setup>
// Импорт composable-функции для работы с состоянием пользователей
import { useUsers } from './composable/useUsers';
// Импорт встроенного хука маршрутизации Vue Router
import { useRouter } from 'vue-router';

// Извлекаем текущего пользователя (currentUser) и функцию его изменения (setUser)
const { currentUser, setUser } = useUsers();
// Инициализируем объект роутера для программной навигации
const router = useRouter();

/**
 * Функция для выхода пользователя из системы.
 * Сбрасывает данные авторизации до состояния гостя и перенаправляет на главную.
 */
function logout() {
  // Сбрасываем пользователя в состояние дефолтного гостя без прав админа
  setUser({ name: 'guest', admin: false });
  // Возвращаем пользователя на главную страницу сайта
  router.push('/');
}
</script>

<style scoped>
/* ==========================================================================
   ОРИГИНАЛЬНЫЕ КЛАССЫ ПРОЕКТА
   ========================================================================== */

/* Контейнер действий пользователя в шапке (кнопки войти/выйти, имя) */
.user-actions {
  display: flex;
  align-items: center;
  margin-left: 10px;
}

/* Вспомогательный класс для уменьшения размера кнопок */
.btn-sm {
  padding: 5px 10px;
  font-size: 14px;
}

/* ==========================================================================
   СТИЛИ ДЛЯ ОФОРМЛЕНИЯ ЦИФРОВОЙ ТЕМАТИКИ (Hi-Tech / Dark Mode)
   ========================================================================== */

/* Стили главного контейнера всего приложения */
.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh; /* Растягивает приложение на всю высоту экрана */
  background-color: #0f111a; /* Глубокий темно-синий/черный фон в стиле IT */
  color: #e2e8f0; /* Светло-серый цвет текста для хорошей читаемости */
  font-family: system-ui, -apple-system, sans-serif; /* Современный системный шрифт */
}

/* Стили шапки сайта */
.header {
  display: flex;
  justify-content: space-between; /* Распределяет элементы по краям */
  align-items: center;
  background-color: #1a1d29; /* Темный фон плашки шапки */
  padding: 15px 30px;
  border-bottom: 2px solid #00f2fe; /* Неоновая синяя технологичная полоса */
  box-shadow: 0 4px 20px rgba(0, 242, 254, 0.15); /* Мягкое свечение от полосы */
}

/* Стили текста логотипа */
.logo h4 {
  margin: 0;
  font-size: 22px;
  font-weight: 800;
  color: #00f2fe; /* Яркий неоновый цвет */
  text-shadow: 0 0 10px rgba(0, 242, 254, 0.4); /* Эффект киберпанк-свечения букв */
}

/* Контейнер списка ссылок навигации */
.nav {
  display: flex;
  gap: 20px; /* Отступы между ссылками */
}

/* Ссылки главного меню */
.nav-link {
  color: #94a3b8; /* Спокойный серый цвет в пассивном состоянии */
  text-decoration: none; /* Отмена стандартного подчеркивания */
  transition: all 0.2s ease; /* Плавная анимация наведения */
}

/* Эффект при наведении или на активной странице */
.nav-link:hover, .router-link-active {
  color: #00f2fe; /* Перекрашивание в цвет неона */
  text-shadow: 0 0 8px rgba(0, 242, 254, 0.5); /* Подсветка текста */
}

/* Кнопка "Войти" (Авторизация) */
.btn-auth {
  background: #00f2fe; /* Сплошная заливка неоновым цветом */
  color: #0f111a; /* Темный текст для контраста */
  border: none;
  border-radius: 4px;
  font-weight: bold;
  text-decoration: none;
  text-align: center;
  transition: all 0.2s ease;
}

/* Свечение кнопки "Войти" при наведении */
.btn-auth:hover {
  box-shadow: 0 0 12px rgba(0, 242, 254, 0.6);
}

/* Кнопка "Выйти" */
.btn-exit {
  background: transparent; /* Прозрачный фон */
  color: #ff4757; /* Красный цвет предупреждения */
  border: 1px solid #ff4757; /* Красная рамка */
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s ease;
}

/* Эффект наведения для кнопки выхода */
.btn-exit:hover {
  background: rgba(255, 71, 87, 0.1); /* Легкая красная заливка */
}

/* Основной блок контента страниц */
.main {
  flex: 1; /* Прижимает футер к низу, забирая все свободное пространство */
  padding: 20px;
}

/* Подвал сайта */
.footer {
  background-color: #0b0c10; /* Самый темный оттенок для подвала */
  padding: 20px;
  text-align: center;
  border-top: 1px solid #1a1d29; /* Разделительная линия сверху */
  color: #64748b; /* Приглушенный цвет текста */
  font-size: 14px;
}

/* Сброс внешних отступов у абзацев подвала */
.footer p {
  margin: 5px 0;
}

/* Контейнер ссылок внутри подвала */
.footer-links {
  margin-top: 10px;
  display: flex;
  justify-content: center;
  gap: 15px;
}

/* Особый стиль для ссылок подвала (более темный, чтобы не отвлекать) */
.footer-links .nav-link {
  font-size: 13px;
  color: #475569;
}

/* Наведение на ссылки в подвале */
.footer-links .nav-link:hover {
  color: #94a3b8;
}
</style>
