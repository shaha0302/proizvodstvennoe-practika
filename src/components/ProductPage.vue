<template>
  <div class="product-page" v-if="product">
    <div class="container">
      <!-- Кнопка возврата с обновленной неоновой стрелкой -->
      <router-link :to="{ name: 'Catalog'}" class="back-btn"><b>← Назад в каталог</b></router-link>
      
      <div class="main-grid">
        <!-- Контейнер картинки в ИТ-стиле -->
        <div class="image-container cyber-card">
          <img :src="product.img" :alt="product.name" class="main-img">
        </div>
        
        <!-- Контейнер информации о гаджете -->
        <div class="info-container cyber-card">
          <h1 class="product-title">{{ product.name }}</h1>
          
          <div class="price-section">
            <span v-if="product.oldPrice" class="old-price">{{ product.oldPrice }}</span>
            <span class="current-price">{{ product.price }}</span>
          </div>
          
          <div class="description-section">
            <h3>Описание</h3>
            <p>{{ product.description }}</p>
          </div>
          
          <div class="product-actions">
            <!-- Корзина -->
            <button @click="handleAddToCart" class="buy-now-btn">
              Добавить в корзину
            </button>
            
            <!-- ИЗБРАННОЕ -->
            <button @click="handleToggleFavorite" class="fav-toggle-btn" :class="{ 'is-active': isFavorite(product.id) }" >
              {{ isFavorite(product.id) ? 'В избранном' : 'В избранное' }}
            </button>
            
            <!-- Кнопка отзывов -->
            <button @click="showReviews = !showReviews" class="reviews-toggle-btn">
              <span v-if="showReviews">Скрыть отзывы</span>
              <span v-else>Отзывы ({{ reviewsCount }})</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Блок отзывов покупателей -->
      <div v-if="showReviews" class="reviews-container cyber-card">
        <h2 class="reviews-title">Отзывы покупателей</h2>
        
        <div v-if="product.reviews && product.reviews.length > 0" class="reviews-list">
          <div v-for="(rev, index) in product.reviews" :key="index" class="review-item">
            <div class="review-header">
              <span class="review-user">{{ rev.user }}</span>
              <span class="review-date">{{ rev.date }}</span>
            </div>
            <p class="review-text">{{ rev.text }}</p>
          </div>
        </div>
        
        <div v-else class="empty-reviews">
          <p>Об этом товаре еще нет отзывов. Станьте первым!</p>
        </div>
      </div>
    </div>
  </div>
  
  <!-- Заглушка, если ID товара не подошел -->
  <div v-else class="not-found">
    <h2>Товар не найден</h2>
    <router-link to="/">На главную</router-link>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useProducts } from '../composable/useProducts';
import { useUsers } from '../composable/useUsers';
import { useCart } from '../composable/useCart';
import { useFavorites } from '../composable/useFavorites';

const route = useRoute();
const router = useRouter();
const { getProductById } = useProducts();
const { currentUser } = useUsers(); // Здесь лежит наш пользователь
const { addToCart } = useCart();
const { toggleFavorite, isFavorite } = useFavorites();

const showReviews = ref(false);

const product = computed(function() {
  return getProductById(route.params.id);
});

// Проверка: авторизован ли пользователь (не гость и не null)
const isAuth = computed(() => {
  return currentUser.value && currentUser.value.name && currentUser.value.name !== 'guest';
});

// Добавление в корзину с редиректом
function handleAddToCart() {
  if (isAuth.value) {
    addToCart(product.value);
    alert('Товар добавлен в корзину!');
  } else {
    alert('Для добавления товара в корзину необходимо войти в аккаунт');
    router.push({ name: 'Login' }); // Перенаправляем на логин
  }
}

// Добавление в избранное с редиректом
function handleToggleFavorite() {
  if (isAuth.value) {
    toggleFavorite(product.value);
  } else {
    alert('Для работы с избранным необходимо войти в аккаунт');
    router.push({ name: 'Login' }); // Перенаправляем на логин
  }
}

const reviewsCount = computed(function() {
  return product.value?.reviews ? product.value.reviews.length : 0;
});
</script>

<style scoped>
/* Главный фон и шрифт страницы товара */
.product-page {
  background-color: #0f111a;
  color: #e2e8f0;
  min-height: 100vh;
  padding: 30px 0;
  font-family: system-ui, -apple-system, sans-serif;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Кнопка "Назад в каталог" */
.back-btn {
  display: inline-block;
  color: #94a3b8;
  text-decoration: none;
  margin-bottom: 25px;
  transition: color 0.2s, text-shadow 0.2s;
  font-size: 0.95rem;
}

.back-btn:hover {
  color: #00f2fe;
  text-shadow: 0 0 8px rgba(0, 242, 254, 0.4);
}

/* Сетка страницы */
.main-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  margin-bottom: 30px;
}

/* Вместо старого white-card делаем темные карточки Hi-Tech */
.cyber-card {
  background-color: #1a1d29;
  border: 1px solid #2e3446;
  border-radius: 14px;
  padding: 30px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
}

/* Контейнер картинки */
.image-container {
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #12141c;
}

.main-img {
  max-width: 100%;
  max-height: 400px;
  object-fit: contain;
  border-radius: 8px;
}

/* Информация о товаре */
.info-container {
  display: flex;
  flex-direction: column;
}

.product-title {
  font-size: 2.2rem;
  color: #ffffff;
  margin: 0 0 20px 0;
  font-weight: 700;
}

/* Цены */
.price-section {
  display: flex;
  align-items: baseline;
  gap: 15px;
  margin-bottom: 25px;
  padding-bottom: 20px;
  border-bottom: 1px solid #2e3446;
}

.current-price {
  font-size: 2rem;
  font-weight: 800;
  color: #00f2fe;
  text-shadow: 0 0 10px rgba(0, 242, 254, 0.2);
}

.old-price {
  font-size: 1.2rem;
  color: #64748b;
  text-decoration: line-through;
}

/* Описание */
.description-section {
  margin-bottom: 30px;
}

.description-section h3 {
  font-size: 1.2rem;
  color: #ffffff;
  margin: 0 0 12px 0;
}

.description-section p {
  color: #94a3b8;
  line-height: 1.6;
  font-size: 1rem;
  margin: 0;
}

/* Кнопки действий */
.product-actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: auto; /* Прижимает кнопки к низу */
}

/* Главная кнопка "Добавить в корзину" */
.buy-now-btn {
  width: 100%;
  padding: 15px;
  background: linear-gradient(45deg, #00f2fe, #4facfe);
  color: #0f111a;
  border: none;
  border-radius: 8px;
  font-weight: bold;
  font-size: 1.05rem;
  cursor: pointer;
  transition: box-shadow 0.2s, opacity 0.2s;
}

.buy-now-btn:hover {
  box-shadow: 0 0 15px rgba(0, 242, 254, 0.5);
  opacity: 0.95;
}

/* Кнопка "В избранное" */
.fav-toggle-btn {
  width: 100%;
  padding: 12px;
  background-color: transparent;
  color: #ffffff;
  border: 1px solid #2e3446;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.fav-toggle-btn:hover {
  border-color: #94a3b8;
  background-color: rgba(255, 255, 255, 0.02);
}

/* Стилизация активной кнопки Избранного */
.fav-toggle-btn.is-active {
  background-color: rgba(255, 0, 127, 0.1);
  color: #ff007f;
  border-color: #ff007f;
  box-shadow: 0 0 10px rgba(255, 0, 127, 0.2);
}

/* Кнопка отзывов */
.reviews-toggle-btn {
  width: 100%;
  padding: 12px;
  background-color: #12141c;
  color: #94a3b8;
  border: 1px solid #2e3446;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.reviews-toggle-btn:hover {
  color: #ffffff;
  border-color: #00f2fe;
}

/* Блок отзывов */
.reviews-container {
  margin-top: 30px;
}

.reviews-title {
  font-size: 1.5rem;
  color: #ffffff;
  margin: 0 0 20px 0;
  border-left: 4px solid #ff007f;
  padding-left: 10px;
}

.reviews-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.review-item {
  background-color: #12141c;
  border: 1px solid #2e3446;
  border-radius: 8px;
  padding: 15px 20px;
}

.review-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}

.review-user {
  font-weight: bold;
  color: #00f2fe;
}

.review-date {
  color: #64748b;
  font-size: 0.9rem;
}

.review-text {
  color: #e2e8f0;
  margin: 0;
  line-height: 1.5;
}

.empty-reviews {
  text-align: center;
  color: #64748b;
  padding: 20px 0;
}

/* Стили экрана, если товар отсутствует в БД */
.not-found {
  text-align: center;
  padding: 100px 20px;
  background-color: #0f111a;
  color: #e2e8f0;
  min-height: 100vh;
}

.not-found h2 {
  font-size: 2rem;
  margin-bottom: 20px;
}

.not-found a {
  color: #00f2fe;
  text-decoration: none;
  font-weight: bold;
  border: 1px solid #00f2fe;
  padding: 10px 20px;
  border-radius: 6px;
  transition: all 0.2s ease;
}

.not-found a:hover {
  background-color: rgba(0, 242, 254, 0.1);
  box-shadow: 0 0 10px rgba(0, 242, 254, 0.3);
}

/* Адаптивность для смартфонов */
@media (max-width: 768px) {
  .main-grid {
    grid-template-columns: 1fr;
  }
  .product-title {
    font-size: 1.8rem;
  }
}
</style>
