<template>
  <div class="catalog-page">
    <div class="container">
      <h1 class="catalog-title">Каталог товаров</h1>
      
      <div class="controls-wrapper">
        <!-- Поиск с иконкой (можно добавить лупу через CSS) -->
        <div class="search-wrapper">
          <input v-model="searchQuery" type="text" placeholder="Поиск по названию..." class="search-input" />
        </div>
        
        <!-- Стилизованные фильтры-табы -->
        <div class="filter-tabs">
          <label v-for="cat in categories" :key="cat.id" class="tab-item">
            <input type="radio" v-model="selectedCategory" :value="cat.id" name="category" class="hidden-radio" >
            <span class="tab-label">{{ cat.label }}</span>
          </label>
        </div>
      </div>

      <!-- Сетка товаров -->
      <div class="product-grid" v-if="filteredProducts.length > 0">
        <div v-for="product in filteredProducts" :key="product.id" class="product-card">
          <!-- Бейджик скидки перекрашен в неоновый розовый -->
          <div class="badge" v-if="product.oldPrice">Sale</div>
          <div class="image-box">
            <img :src="product.img" class="product-image" :alt="product.name" />
          </div>
          <div class="product-info">
            <h3 class="product-name">{{ product.name }}</h3>
            <div class="price-container">
              <span class="current-price">{{ product.price }} ₽</span>
              <span v-if="product.oldPrice" class="old-price">{{ product.oldPrice }} ₽</span>
            </div>
            <router-link :to="'/product/' + product.id" class="buy-btn">
              Подробнее
            </router-link>
          </div>
        </div>
      </div>

      <!-- Сообщение, если ничего не найдено -->
      <div v-else class="no-results">
        <div class="no-results-icon">🔍</div>
        <p>Ничего не нашлось. Попробуйте изменить запрос.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useProducts } from '../composable/useProducts';

const { products } = useProducts();

const searchQuery = ref('');
const selectedCategory = ref('all');

// Категории изменены со спортивных на компьютерную технику
const categories = [
  { id: 'all', label: 'Все' },
  { id: 'phones', label: 'Смартфоны' },
  { id: 'computers', label: 'Компьютеры' },
  { id: 'components', label: 'Периферия' }
];

const filteredProducts = computed(() => {
  return products.value.filter(product => {
    const nameMatches = product.name.toLowerCase().includes(searchQuery.value.toLowerCase());
    const categoryMatches = selectedCategory.value === 'all' || product.category === selectedCategory.value;
    return nameMatches && categoryMatches;
  });
});
</script>

<style scoped>
/* Главный контейнер каталога в темном стиле */
.catalog-page {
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
.catalog-title {
  font-size: 2.2rem;
  color: #ffffff;
  margin-bottom: 30px;
  border-left: 4px solid #00f2fe;
  padding-left: 15px;
}

/* Блок управления фильтрами и поиском */
.controls-wrapper {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 40px;
  background-color: #1a1d29;
  padding: 20px;
  border-radius: 12px;
  border: 1px solid #2e3446;
}

/* Поле ввода поиска */
.search-wrapper {
  width: 100%;
}

.search-input {
  width: 100%;
  padding: 12px 20px;
  background-color: #12141c;
  border: 1px solid #2e3446;
  border-radius: 8px;
  color: #ffffff;
  font-size: 1rem;
  outline: none;
  box-sizing: border-box;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.search-input:focus {
  border-color: #00f2fe;
  box-shadow: 0 0 10px rgba(0, 242, 254, 0.2);
}

/* Табы переключения категорий */
.filter-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.tab-item {
  cursor: pointer;
}

/* Скрываем дефолтный инпут-радиокнопку */
.hidden-radio {
  display: none;
}

/* Кастомный стиль плашки таба */
.tab-label {
  display: inline-block;
  padding: 10px 20px;
  background-color: #12141c;
  border: 1px solid #2e3446;
  border-radius: 8px;
  font-weight: 600;
  color: #94a3b8;
  transition: all 0.2s ease;
}

.tab-label:hover {
  border-color: #00f2fe;
  color: #ffffff;
}

/* Стиль для активного (выбранного) таба */
.hidden-radio:checked + .tab-label {
  background-color: #00f2fe;
  border-color: #00f2fe;
  color: #0f111a;
  box-shadow: 0 0 12px rgba(0, 242, 254, 0.3);
}

/* Сетка карточек товаров */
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
  border-color: #00f2fe;
  box-shadow: 0 10px 20px rgba(0, 242, 254, 0.15);
}

/* Розовый неоновый бейджик для скидок */
.badge {
  position: absolute;
  top: 15px;
  left: 15px;
  background-color: #ff007f;
  color: #ffffff;
  padding: 4px 10px;
  font-size: 0.8rem;
  font-weight: bold;
  border-radius: 6px;
  z-index: 2;
  box-shadow: 0 0 8px rgba(255, 0, 127, 0.4);
}

/* Контейнер картинки */
.image-box {
  background-color: #12141c;
  padding: 20px;
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid #2e3446;
}

.product-image {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

/* Информация внутри карточки */
.product-info {
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.product-name {
  font-size: 1.1rem;
  color: #ffffff;
  margin: 0 0 15px 0;
  font-weight: 600;
  line-height: 1.4;
}

.price-container {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-top: auto;
  margin-bottom: 15px;
}

.current-price {
  color: #00f2fe;
  font-size: 1.3rem;
  font-weight: 800;
}

.old-price {
  color: #64748b;
  text-decoration: line-through;
  font-size: 0.95rem;
}

/* Навигационная кнопка подробностей */
.buy-btn {
  display: block;
  text-align: center;
  padding: 12px;
  background: linear-gradient(45deg, #00f2fe, #4facfe);
  color: #0f111a;
  text-decoration: none;
  border-radius: 8px;
  font-weight: bold;
  transition: opacity 0.2s, box-shadow 0.2s;
}

.buy-btn:hover {
  box-shadow: 0 0 12px rgba(0, 242, 254, 0.4);
  opacity: 0.9;
}

/* Блок заглушки, если поиск не дал результатов */
.no-results {
  text-align: center;
  padding: 60px 20px;
  color: #64748b;
}

.no-results-icon {
  font-size: 3.5rem;
  margin-bottom: 15px;
}

.no-results p {
  font-size: 1.1rem;
}
</style>
