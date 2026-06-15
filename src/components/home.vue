<template>
  <div class="home-page">
    <section class="hero">
      <!-- Заменена спортивная тема на цифровую технику -->
      <h1>Каталог цифровой и компьютерной техники 💻⚡️⚙️</h1>
    </section>

    <div class="product-grid">
      <div v-for="product in limitedProducts" :key="product.id" class="product-card">
        <img :src="product.img" class="product-image" :alt="product.name" />
        <div class="product-info">
          <h3>{{ product.name }}</h3>
          <div class="price-container">
            <span class="old-price">{{ product.oldPrice }}</span>
            <span class="current-price">{{ product.price }}</span>
          </div>
          <!-- Динамическая ссылка по ID -->
          <router-link :to="'/product/' + product.id" class="buy-btn">Подробнее</router-link>
        </div>
      </div>
    </div>

    <section class="promotions">
      <h2>Специальные предложения для наших клиентов.</h2>
      <div class="promo-cards">
        <div class="promo-card">
          <h3>Скидка 😍</h3>
          <!-- Спортивный контекст изменен на ИТ-контекст -->
          <p>Покупайте сейчас и получите скидку 20% на гаджеты!</p>
          <button class="btn btn-small">Смотреть акции</button>
        </div>
        <div class="promo-card">
          <h3>Бонус!</h3>
          <p>500 бонусов при регистрации.</p>
          <router-link :to="{ name: 'Registor' }" class="btn btn-small">Зарегистрироваться</router-link>
        </div>
      </div>
    </section>

    <section class="delivery-section">
      <h2>Доставка и оплата</h2>
      <div class="delivery-cards">
        <div class="delivery-card"><h3>🚚 Доставка</h3></div>
        <div class="delivery-card"><h3>💳 Оплата</h3></div>
        <div class="delivery-card"><h3>🔄 Гарантия</h3></div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useProducts } from '../composable/useProducts';

const { products } = useProducts();

// Создаем список только из 4-х товаров для главной
const limitedProducts = computed(function() {
  return products.value.slice(0, 4);
});
</script>

<style scoped>
/* Главный контейнер в темном ИТ-стиле */
.home-page {
  background-color: #0f111a;
  color: #e2e8f0;
  padding: 20px;
  font-family: system-ui, -apple-system, sans-serif;
}

/* Секция баннера (Hero) */
.hero {
  text-align: center;
  padding: 40px 20px;
  background: linear-gradient(135deg, #161925 0%, #1a1d29 100%);
  border-radius: 12px;
  border: 1px solid #2e3446;
  margin-bottom: 30px;
  box-shadow: 0 4px 20px rgba(0, 242, 254, 0.1);
}

.hero h1 {
  margin: 0;
  font-size: 2rem;
  color: #00f2fe;
  text-shadow: 0 0 12px rgba(0, 242, 254, 0.4);
}

/* Сетка товаров */
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 25px;
  padding: 20px 0;
}

/* Стилизация карточки товара под Hi-Tech */
.product-card {
  background-color: #1a1d29;
  border: 1px solid #2e3446;
  padding: 20px;
  border-radius: 14px;
  text-align: center;
  transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.product-card:hover {
  transform: translateY(-5px);
  border-color: #00f2fe;
  box-shadow: 0 10px 20px rgba(0, 242, 254, 0.15);
}

.product-image {
  width: 100%;
  height: 200px;
  object-fit: contain;
  background-color: #12141c;
  border-radius: 8px;
  padding: 10px;
  box-sizing: border-box;
}

.product-info h3 {
  font-size: 1.1rem;
  color: #ffffff;
  margin: 15px 0 10px 0;
}

.price-container {
  margin: 10px 0;
}

.old-price {
  text-decoration: line-through;
  color: #64748b;
  margin-right: 10px;
  font-size: 0.9rem;
}

/* Изменен цвет текущей цены на фирменный неоновый синий/бирюзовый */
.current-price {
  color: #00f2fe;
  font-weight: bold;
  font-size: 1.3rem;
  text-shadow: 0 0 8px rgba(0, 242, 254, 0.2);
}

/* Кнопка "Подробнее" в стиле киберпанк-градиента */
.buy-btn {
  display: block;
  margin-top: 15px;
  padding: 12px 20px;
  background: linear-gradient(45deg, #00f2fe, #4facfe);
  color: #0f111a;
  text-decoration: none;
  border-radius: 8px;
  font-weight: bold;
  transition: box-shadow 0.2s ease, transform 0.2s ease;
}

.buy-btn:hover {
  box-shadow: 0 0 12px rgba(0, 242, 254, 0.5);
  transform: translateY(-1px);
}

/* Секция Акций */
.promotions {
  margin: 40px 0;
}

.promotions h2, .delivery-section h2 {
  font-size: 1.5rem;
  color: #ffffff;
  margin-bottom: 20px;
  border-left: 4px solid #ff007f;
  padding-left: 10px;
}

.promo-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
}

.promo-card {
  background: linear-gradient(135deg, #1a1d29 0%, #13151f 100%);
  border: 1px solid #2e3446;
  padding: 25px;
  border-radius: 12px;
  text-align: left;
}

.promo-card h3 {
  margin: 0 0 10px 0;
  color: #ff007f;
  font-size: 1.3rem;
}

.promo-card p {
  color: #94a3b8;
  font-size: 0.95rem;
  line-height: 1.5;
  margin-bottom: 20px;
}

/* Ваши оригинальные кнопки с новым неоновым ИТ-цветом (розовый неон для акций) */
.btn-small {
  display: inline-block;
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 600;
  color: #ff007f;
  text-decoration: none;
  border: 1.5px solid #ff007f;
  border-radius: 8px;
  background-color: transparent;
  transition: all 0.2s ease;
  cursor: pointer;
}

.btn-small:hover {
  background-color: #ff007f;
  color: #ffffff !important;
  box-shadow: 0 4px 12px rgba(255, 0, 127, 0.3);
  transform: translateY(-1px);
}

.btn-small:active {
  transform: translateY(0);
}

/* Секция доставки и условий */
.delivery-section {
  margin-top: 40px;
}

.delivery-section h2 {
  border-left-color: #00f2fe;
}

.delivery-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}

.delivery-card {
  background-color: #12141c;
  border: 1px solid #1a1d29;
  padding: 20px;
  border-radius: 10px;
  text-align: center;
  transition: background-color 0.2s;
}

.delivery-card:hover {
  background-color: #1a1d29;
  border-color: #2e3446;
}

.delivery-card h3 {
  margin: 0;
  color: #e2e8f0;
  font-size: 1.1rem;
}
</style>
