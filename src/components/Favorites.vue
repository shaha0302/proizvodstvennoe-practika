<template>
  <div class="favorites-page">
    <div class="container">
      <h1 class="page-title">Избранные товары</h1>
      
      <!-- Если ничего не добавили -->
      <div v-if="favorites.length === 0" class="empty-state cyber-card">
        <div class="empty-icon">❤️</div>
        <p>Вы еще ничего не добавили в избранное.</p>
        <router-link :to="{ name: 'Catalog' }" class="go-back-btn">Вернуться к покупкам</router-link>
      </div>
      
      <!-- Список избранного -->
      <div v-else class="product-grid">
        <div v-for="product in favorites" :key="product.id" class="product-card">
          <!-- Розовый неоновый бейджик сердечка -->
          <div class="fav-badge">❤️</div>
          
          <div class="img-wrapper">
            <img :src="product.img" class="prod-img" alt="product">
          </div>
          
          <div class="prod-info">
            <h3 class="prod-name">{{ product.name }}</h3>
            <p class="price">{{ product.price }}</p>
            
            <div class="actions">
              <!-- Ссылка на страницу товара -->
              <router-link :to="{ name: 'product', params: { id: product.id } }" class="view-btn">
                Подробнее
              </router-link>
              <!-- Кнопка удаления из избранного -->
              <button @click="toggleFavorite(product)" class="remove-btn" title="Удалить">
                <span class="trash-icon">✕</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, watch } from 'vue'; 
import { useRouter } from 'vue-router'; 
import { useFavorites } from '../composable/useFavorites';
import { useUsers } from '../composable/useUsers'; 

const router = useRouter();
const { currentUser } = useUsers();
const { favorites, toggleFavorite } = useFavorites();

// Функция редиректа на 404
function redirectToError() {
  router.replace({ name: 'NotFound', query: { reason: 'unauthorized' } });
}

// 1. Проверка при загрузке: если гость — отправляем на 404
onMounted(function() {
  if (!currentUser.value || currentUser.value.name === 'guest') {
    redirectToError();
  }
});

// 2. Слежка в реальном времени: если нажал "Выйти", находясь здесь
watch(
   Sherwood => currentUser.value,
  function(newUser) {
    if (!newUser || newUser.name === 'guest') {
      redirectToError();
    }
  },
  { deep: true }
);
</script>

<style scoped>
/* Главный фон и шрифт страницы избранного */
.favorites-page {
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

/* Заголовок страницы */
.page-title {
  font-size: 2.2rem;
  color: #ffffff;
  margin-bottom: 30px;
  border-left: 4px solid #ff007f; /* Розовая полоса под цвет избранного */
  padding-left: 15px;
}

/* Стили пустого состояния */
.empty-state {
  text-align: center;
  padding: 60px 20px;
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 15px;
  filter: drop-shadow(0 0 10px rgba(255, 0, 127, 0.4));
}

.empty-state p {
  font-size: 1.2rem;
  color: #94a3b8;
  margin-bottom: 25px;
}

.go-back-btn {
  display: inline-block;
  padding: 12px 24px;
  background: linear-gradient(45deg, #00f2fe, #4facfe);
  color: #0f111a;
  text-decoration: none;
  font-weight: bold;
  border-radius: 8px;
  transition: box-shadow 0.2s;
}

.go-back-btn:hover {
  box-shadow: 0 0 15px rgba(0, 242, 254, 0.4);
}

/* Стеклянные карточки-заглушки */
.cyber-card {
  background-color: #1a1d29;
  border: 1px solid #2e3446;
  border-radius: 14px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
}

/* Сетка карточек избранного */
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 30px;
}

/* Карточка товара */
.product-card {
  background-color: #1a1d29;
  border: 1px solid #2e3446;
  border-radius: 14px;
  overflow: hidden;
  position: relative;
  display: flex;
  flex-direction: column;
  transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
}

.product-card:hover {
  transform: translateY(-5px);
  border-color: #ff007f;
  box-shadow: 0 10px 20px rgba(255, 0, 127, 0.15);
}

/* Розовый бейдж сердечка */
.fav-badge {
  position: absolute;
  top: 15px;
  left: 15px;
  background-color: rgba(255, 0, 127, 0.15);
  border: 1px solid rgba(255, 0, 127, 0.3);
  padding: 6px;
  font-size: 1rem;
  border-radius: 50%;
  z-index: 2;
  box-shadow: 0 0 8px rgba(255, 0, 127, 0.2);
  line-height: 1;
}

/* Обертка изображения */
.img-wrapper {
  background-color: #12141c;
  padding: 20px;
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid #2e3446;
}

.prod-img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

/* Блок информации о товаре */
.prod-info {
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.prod-name {
  font-size: 1.1rem;
  color: #ffffff;
  margin: 0 0 10px 0;
  font-weight: 600;
  line-height: 1.4;
}

.price {
  color: #00f2fe;
  font-weight: 800;
  font-size: 1.25rem;
  margin: 0 0 20px 0;
  margin-top: auto; /* Выталкивает цену к кнопкам */
}

/* Кнопки действий */
.actions {
  display: flex;
  gap: 10px;
}

.view-btn {
  flex: 1;
  text-align: center;
  padding: 10px;
  background: linear-gradient(45deg, #00f2fe, #4facfe);
  color: #0f111a;
  text-decoration: none;
  border-radius: 8px;
  font-weight: bold;
  transition: opacity 0.2s, box-shadow 0.2s;
  font-size: 0.95rem;
}

.view-btn:hover {
  box-shadow: 0 0 12px rgba(0, 242, 254, 0.4);
  opacity: 0.9;
}

.remove-btn {
  padding: 10px 14px;
  background-color: transparent;
  border: 1px solid rgba(255, 71, 87, 0.4);
  color: #ff4757;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.remove-btn:hover {
  background-color: rgba(255, 71, 87, 0.1);
  border-color: #ff4757;
}

.trash-icon {
  font-size: 0.9rem;
  font-weight: bold;
}
</style>
