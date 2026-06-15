<template>
  <div class="cart-page">
    <div class="container">
      <h1 class="page-title">Ваша корзина</h1>
      
      <!-- Если корзина пуста -->
      <div v-if="cart.length === 0" class="empty-cart">
        <div class="empty-icon">🛒</div>
        <p>В корзине пока ничего нет.</p>
        <router-link :to="{ name: 'Catalog' }" class="go-back-btn">Перейти в каталог</router-link>
      </div>
      
      <!-- Если в корзине есть товары -->
      <div v-else class="cart-content">
        <div class="cart-items">
          <!-- Каждая карточка товара теперь имеет класс cyber-card -->
          <div v-for="item in cart" :key="item.id" class="cart-item cyber-card">
            <div class="item-main">
              <img :src="item.img" :alt="item.name" class="cart-img">
              <div class="item-info">
                <h3 class="item-name">{{ item.name }}</h3>
                <p class="item-price">{{ item.price }}</p>
              </div>
            </div>
            
            <!-- Управление количеством товара -->
            <div class="quantity-controls">
              <button @click="updateCount(item, -1)" class="count-btn" :disabled="(item.quantity || 1) <= 1">—</button>
              <span class="count-value">{{ item.quantity || 1 }}</span>
              <button @click="updateCount(item, 1)" class="count-btn">+</button>
            </div>
            
            <!-- Кнопка удаления -->
            <button @click="removeFromCart(item.id)" class="remove-btn">
              <span class="trash-icon">🗑</span> Удалить
            </button>
          </div>
        </div>
        
        <!-- Правая колонка с итоговой информацией заказа -->
        <div class="cart-summary-wrapper">
          <div class="cart-summary cyber-card">
            <h3 class="summary-title">Итог заказа</h3>
            
            <!-- ПОЛЕ АДРЕСА -->
            <div class="address-section">
              <label for="address">Адрес доставки:</label>
              <input id="address" v-model="deliveryAddress" type="text" placeholder="например: г. Санкт-Петербург, ул. ..." class="address-input" />
            </div>
            
            <div class="summary-row">
              <span>Всего единиц:</span>
              <span>{{ totalItemsCount }} шт.</span>
            </div>
            
            <div class="summary-row total">
              <span>К оплате:</span>
              <span class="total-price">{{ totalPrice }} руб.</span>
            </div>
            
            <!-- Главные кнопки действий в корзине -->
            <button @click="handleOrder" class="checkout-btn">Оформить заказ</button>
            <button @click="clearCart" class="clear-btn">Очистить корзину</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useCart } from '../composable/useCart';
import { useUsers } from '../composable/useUsers';

const router = useRouter();
const { currentUser } = useUsers();
const { cart, removeFromCart, clearCart } = useCart();

// Переменная для адреса
const deliveryAddress = ref('');

// Подсчет общего количества единиц товара в корзине
const totalItemsCount = computed(() => {
  return cart.value.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0);
});

// Математический подсчет итоговой суммы (удаляет буквы и преобразует строку цены в число)
const totalPrice = computed(() => {
  return cart.value.reduce((sum, item) => {
    const price = parseInt(String(item.price).replace(/[^0-9]/g, '')) || 0;
    const qty = Number(item.quantity) || 1;
    return sum + (price * qty);
  }, 0);
});

// Функция изменения количества на +1 или -1
function updateCount(item, delta) {
  const newCount = (Number(item.quantity) || 1) + delta;
  if (newCount >= 1) {
    item.quantity = newCount;
  }
}

// Обработчик кнопки "Оформить заказ"
function handleOrder() {
  // Проверка на заполнение адреса
  if (!deliveryAddress.value.trim()) {
    alert('Пожалуйста, введите адрес доставки!');
    return;
  }
  
  alert(
    `Заказ успешно оформлен!\n` +
    `Сумма: ${totalPrice.value} руб.\n` +
    `Адрес доставки: ${deliveryAddress.value}`
  );
  
  deliveryAddress.value = ''; // Очищаем адрес после заказа
  clearCart(); // Полностью очищаем корзину после успешной покупки
}

// Защита страницы: перенаправление на страницу ошибки для неавторизованных пользователей
function redirectToError() {
  router.replace({ name: 'NotFound', query: { reason: 'unauthorized' } });
}

// Проверка авторизации при монтировании компонента
onMounted(() => {
  if (!currentUser.value || currentUser.value.name === 'guest') {
    redirectToError();
  }
});

// Слежка за авторизацией в реальном времени (если разлогинился — выкидываем с этой страницы)
watch(() => currentUser.value, (newUser) => {
  if (!newUser || newUser.name === 'guest') {
    redirectToError();
  }
}, { deep: true });
</script>

<style scoped>
/* Главный фон и шрифт страницы корзины */
.cart-page {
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
  border-left: 4px solid #00f2fe;
  padding-left: 15px;
}

/* Стили пустой корзины */
.empty-cart {
  text-align: center;
  padding: 60px 20px;
  background-color: #1a1d29;
  border: 1px solid #2e3446;
  border-radius: 14px;
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 15px;
}

.empty-cart p {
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

/* Сетка основного контента корзины */
.cart-content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 30px;
  align-items: start;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* Новые Hi-Tech карточки вместо белых white-card */
.cyber-card {
  background-color: #1a1d29;
  border: 1px solid #2e3446;
  border-radius: 14px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
}

/* Элемент товара в корзине */
.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}

.item-main {
  display: flex;
  align-items: center;
  gap: 20px;
  flex: 1;
}

.cart-img {
  width: 80px;
  height: 80px;
  object-fit: contain;
  background-color: #12141c;
  border-radius: 8px;
  padding: 5px;
}

.item-name {
  font-size: 1.1rem;
  color: #ffffff;
  margin: 0 0 5px 0;
  font-weight: 600;
}

.item-price {
  color: #00f2fe;
  font-weight: 700;
  font-size: 1.1rem;
  margin: 0;
}

/* Кнопки и блок изменения количества */
.quantity-controls {
  display: flex;
  align-items: center;
  background-color: #12141c;
  border: 1px solid #2e3446;
  border-radius: 8px;
  padding: 4px;
}

.count-btn {
  background: transparent;
  border: none;
  color: #ffffff;
  width: 32px;
  height: 32px;
  font-size: 1.1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.2s;
}

.count-btn:hover:not(:disabled) {
  color: #00f2fe;
}

.count-btn:disabled {
  color: #475569;
  cursor: not-allowed;
}

.count-value {
  font-weight: bold;
  padding: 0 12px;
  min-width: 20px;
  text-align: center;
}

/* Кнопка "Удалить" */
.remove-btn {
  background: transparent;
  border: 1px solid #ff4757;
  color: #ff4757;
  padding: 8px 14px;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: 600;
  transition: all 0.2s ease;
}

.remove-btn:hover {
  background-color: rgba(255, 71, 87, 0.1);
  box-shadow: 0 0 10px rgba(255, 71, 87, 0.2);
}

/* Блок итога заказа */
.cart-summary {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.summary-title {
  font-size: 1.3rem;
  color: #ffffff;
  margin: 0;
  border-bottom: 1px solid #2e3446;
  padding-bottom: 12px;
}

/* Поле адреса доставки */
.address-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.address-section label {
  color: #94a3b8;
  font-size: 0.9rem;
  font-weight: 600;
}

.address-input {
  width: 100%;
  padding: 12px;
  background-color: #12141c;
  border: 1px solid #2e3446;
  border-radius: 8px;
  color: #ffffff;
  font-size: 0.95rem;
  outline: none;
  box-sizing: border-box;
  transition: border-color 0.2s;
}

.address-input:focus {
  border-color: #00f2fe;
}

/* Строки параметров заказа */
.summary-row {
  display: flex;
  justify-content: space-between;
  color: #94a3b8;
  font-size: 1rem;
}

.summary-row.total {
  color: #ffffff;
  font-weight: bold;
  border-top: 1px solid #2e3446;
  padding-top: 15px;
  font-size: 1.1rem;
}

.total-price {
  color: #00f2fe;
  font-size: 1.4rem;
  font-weight: 800;
  text-shadow: 0 0 8px rgba(0, 242, 254, 0.2);
}

/* Кнопки корзины */
.checkout-btn {
  width: 100%;
  padding: 14px;
  background: linear-gradient(45deg, #00f2fe, #4facfe);
  color: #0f111a;
  border: none;
  border-radius: 8px;
  font-weight: bold;
  font-size: 1.05rem;
  cursor: pointer;
  transition: box-shadow 0.2s, opacity 0.2s;
}

.checkout-btn:hover {
  box-shadow: 0 0 15px rgba(0, 242, 254, 0.5);
  opacity: 0.95;
}

.clear-btn {
  width: 100%;
  padding: 10px;
  background: transparent;
  color: #ff4757;
  border: 1px solid #ff4757;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.clear-btn:hover {
  background-color: rgba(255, 71, 87, 0.05);
}

/* Адаптивность для мобильных экранов */
@media (max-width: 900px) {
  .cart-content {
    grid-template-columns: 1fr;
  }
.cart-item {
  flex-direction: column;
  align-items: flex-start;
}
.quantity-controls, .remove-btn {
  width: 100%;
  justify-content: center;
}
}
</style>