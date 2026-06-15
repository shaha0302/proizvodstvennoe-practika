<template>
  <div class="admin-page">
    <h2 class="main-title">Панель управления товарами</h2>
    
    <!-- Форма для добавления и редактирования -->
    <div id="form" class="add-box">
      <h3>{{ isEditing ? 'Редактировать товар' : 'Добавить товар' }}</h3>
      <div class="form-group">
        <!-- Поле Название -->
        <input v-model="newItem.name" class="form-input" @input="handleInput" placeholder="Название товара">
        <!-- Поле Описание -->
        <input v-model="newItem.description" placeholder="Описание товара">
        <!-- Поле Цена -->
        <input v-model="newItem.price" @input="validatePrice" placeholder="Цена (например: 1500)">
        <!-- Поле Старая цена -->
        <input v-model="newItem.oldPrice" @input="validateOldPrice" placeholder="Старая цена (необязательно)">
        
        <!-- Вывод ошибки -->
        <p v-if="errorMessage" class="error-msg">{{ errorMessage }}</p>
        
        <div class="actions">
          <button @click="handleSave" class="btn-add">
            {{ isEditing ? 'Сохранить изменения' : 'Добавить на главную' }}
          </button>
          <button v-if="isEditing" @click="cancelEdit" class="btn-cancel">
            Отмена
          </button>
        </div>
      </div>
    </div>

    <!-- Список товаров -->
    <div class="manage-list">
      <h3 class="section-title">Список товаров</h3>
      <div v-for="product in products" :key="product.id" class="product-item">
        <!-- Информация о товаре -->
        <div class="product-info">
          <strong class="product-name">{{ product.name }}</strong>
          <span class="price-label">{{ product.price }}</span>
          <p class="desc-text">{{ product.description }}</p>
        </div>
        <!-- Кнопки управления -->
        <div class="product-btns">
          <button @click="startEdit(product)" class="btn-edit-blue">Редактировать</button>
          <button @click="removeProduct(product.id)" class="btn-delete-red">Удалить</button>
        </div>
      </div>
    </div>

    <!-- Список пользователей -->
    <div class="manage-users">
      <h3 class="section-title users-border">Зарегистрированные пользователи</h3>
      <!-- Если список пуст -->
      <div v-if="users.length === 0" class="empty-msg">Пользователей пока нет</div>
      
      <!-- Карточка каждого пользователя -->
      <div v-for="user in users" :key="user.login" class="user-card">
        <div class="user-details">
          <strong>{{ user.login }}</strong>
          <span class="user-contacts">({{ user.email }} | {{ user.phone }})</span>
        </div>
        <div class="user-actions-btns">
          <!-- Кнопка удаления (себя удалять нельзя) -->
          <button v-if="canDelete(user)" @click="removeUser(user.id)" class="btn-delete-user">
            Удалить аккаунт
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useProducts } from '../composable/useProducts';
import { useUsers } from '../composable/useUsers';

// Подключаем данные о товарах
const { products, addProduct, removeProduct, updateProduct } = useProducts();
// Подключаем данные о пользователях
const { users, currentUser, removeUser } = useUsers();

// Настройки формы
const isEditing = ref(false); // Состояние: редактируем или нет
const editingId = ref(null); // ID товара, который правим
const errorMessage = ref(''); // Текст ошибки
const lastId = ref(0); // Простой счетчик для новых ID

// Поля формы
const newItem = ref({ name: '', description: '', price: '', oldPrice: '', img: '' });

// Функция: Подготовка к редактированию
function startEdit(product) {
  isEditing.value = true;
  editingId.value = product.id;
  
  // Заполняем форму данными из выбранного товара
  newItem.value.name = product.name;
  newItem.value.description = product.description;
  newItem.value.img = product.img;
  
  // Убираем " руб.", чтобы в инпуте было только число
  newItem.value.price = String(product.price).replace(" руб.", "");
  if (product.oldPrice) {
    newItem.value.oldPrice = String(product.oldPrice).replace(" руб.", "");
  }
  
  // Скроллим страницу вверх к форме
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Функция: Отмена правки
function cancelEdit() {
  isEditing.value = false;
  editingId.value = null;
  resetForm();
}

// Функция: Очистка формы
function resetForm() {
  newItem.value = { name: '', description: '', price: '', oldPrice: '', img: '' };
  errorMessage.value = '';
}

function handleInput() {
  // 1. Убираем все лишние символы (оставляем только буквы и цифры)
  newItem.value.name = newItem.value.name.replace(/[^a-zA-Zа-яА-Я0-9\s]/g, '');
  // 2. Сразу убираем текст ошибки, если пользователь начал что-то писать
  if (newItem.value.name !== '') {
    errorMessage.value = '';
  }
}

function validatePrice() {
  // Оставляем только цифры от 0 до 9
  newItem.value.price = newItem.value.price.replace(/[^0-9]/g, '');
}

function validateOldPrice() {
  // Эта строка просто удаляет всё, что не является цифрой
  newItem.value.oldPrice = newItem.value.oldPrice.replace(/[^0-9]/g, '');
}

// Функция проверяет: можно ли показать кнопку удаления?
function canDelete(user) {
  // Если мы еще не вошли — удалять нельзя
  if (!currentUser.value) {
    return false;
  }
  // Если логин пользователя в списке НЕ совпадает с нашим — удалять можно
  return user.login !== currentUser.value.login;
}

// Функция: Сохранение (главная логика)
function handleSave() {
  errorMessage.value = '';
  
  // Проверка обязательных полей
  if (!newItem.value.name || !newItem.value.price) {
    errorMessage.value = "Заполните Название и Цену!";
    return;
  }
  
  // Создаем объект товара
  const productData = {
    name: newItem.value.name,
    description: newItem.value.description,
    price: newItem.value.price + " руб.",
    oldPrice: newItem.value.oldPrice ? newItem.value.oldPrice + " руб." : "",
    img: newItem.value.img,
    id: 0
  };
  
  // Ручной расчет ID
  if (isEditing.value === true) {
    productData.id = editingId.value; // Оставляем старый ID
  } else {
    lastId.value = lastId.value + 1; // Увеличиваем счетчик
    productData.id = lastId.value; // Присваиваем новый ID
    productData.img = "/src/img/img10.jpeg"; // картинка заглушка для нового товара
  }
  
  // Выбираем действие: обновить или добавить
  if (isEditing.value === true) {
    updateProduct(editingId.value, productData);
    isEditing.value = false;
  } else {
    addProduct(productData);
  }
  
  // Сброс формы
  resetForm();
}
</script>

<style scoped>
/* Общие стили страницы админки */
.admin-page {
  background-color: #0f111a;
  color: #e2e8f0;
  min-height: 100vh;
  padding: 30px;
  font-family: system-ui, -apple-system, sans-serif;
  max-width: 1000px;
  margin: 0 auto;
}

/* Главный заголовок */
.main-title {
  font-size: 2.2rem;
  color: #ffffff;
  margin-bottom: 30px;
  border-left: 4px solid #00f2fe;
  padding-left: 15px;
}

/* Общий стиль заголовков секций */
.section-title {
  font-size: 1.4rem;
  color: #ffffff;
  margin: 40px 0 20px 0;
  padding-bottom: 10px;
  border-bottom: 1px solid #2e3446;
}

.users-border {
  border-bottom-color: #ff007f; /* Розовая полоса для юзеров */
}

/* Форма добавления и редактирования (add-box) */
.add-box {
  background: rgba(26, 29, 41, 0.8);
  backdrop-filter: blur(12px);
  border: 1px solid #2e3446;
  border-radius: 14px;
  padding: 25px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}

.add-box h3 {
  margin: 0 0 20px 0;
  color: #ffffff;
  font-size: 1.3rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

/* Стилизация всех текстовых инпутов формы */
.form-group input {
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

.form-group input:focus {
  border-color: #00f2fe;
  box-shadow: 0 0 10px rgba(0, 242, 254, 0.15);
}

/* Вывод ошибки */
.error-msg {
  background-color: rgba(255, 71, 87, 0.1);
  border: 1px solid #ff4757;
  color: #ff4757;
  padding: 10px;
  border-radius: 6px;
  font-size: 0.9rem;
  text-align: center;
  margin: 0;
}

/* Кнопки управления формой */
.actions {
  display: flex;
  gap: 12px;
}

.btn-add {
  flex: 1;
  padding: 12px;
  background: linear-gradient(45deg, #00f2fe, #4facfe);
  color: #0f111a;
  border: none;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  font-size: 1rem;
  transition: box-shadow 0.2s, opacity 0.2s;
}

.btn-add:hover {
  box-shadow: 0 0 15px rgba(0, 242, 254, 0.4);
  opacity: 0.95;
}

.btn-cancel {
  padding: 12px 24px;
  background: transparent;
  color: #94a3b8;
  border: 1px solid #2e3446;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-cancel:hover {
  border-color: #64748b;
  color: #ffffff;
}

/* Список товаров (manage-list) */
.product-item {
  background-color: #1a1d29;
  border: 1px solid #2e3446;
  border-radius: 10px;
  padding: 15px 20px;
  margin-bottom: 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}

.product-info {
  flex: 1;
}

.product-name {
  font-size: 1.1rem;
  color: #ffffff;
  display: inline-block;
  margin-right: 15px;
}

.price-label {
  color: #00f2fe;
  font-weight: 700;
  font-size: 1.05rem;
}

.desc-text {
  color: #94a3b8;
  font-size: 0.9rem;
  margin: 8px 0 0 0;
  line-height: 1.4;
}

/* Кнопки списка товаров */
.product-btns {
  display: flex;
  gap: 10px;
}

.btn-edit-blue {
  padding: 8px 16px;
  background-color: transparent;
  border: 1px solid #00f2fe;
  color: #00f2fe;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.2s;
}

.btn-edit-blue:hover {
  background-color: rgba(0, 242, 254, 0.1);
}

.btn-delete-red, .btn-delete-user {
  padding: 8px 16px;
  background-color: transparent;
  border: 1px solid #ff4757;
  color: #ff4757;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.2s;
}
.btn-delete-red:hover, .btn-delete-user:hover {
  background-color: rgba(255, 71, 87, 0.1);
}
/* Секция пользователей (manage-users) */
.empty-msg {
  color: #64748b;
  text-align: center;
  padding: 20px;
}
.user-card {
  background-color: #1a1d29;
  border: 1px solid #2e3446;
  border-radius: 10px;
  padding: 15px 20px;
  margin-bottom: 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.user-details strong {
  color: #ffffff;
  font-size: 1.1rem;
}
.user-contacts {
  color: #64748b;
  font-size: 0.9rem;
  margin-left: 10px;
}
.text-disabled {
  color: #475569;
  font-size: 0.9rem;
}
/* Адаптивность под мобилки */@media (max-width: 650px) 
{.product-item, .user-card {flex-direction: column;align-items: flex-start;gap: 15px;}
.product-btns, .user-actions-btns, .actions {width: 100%;}
.product-btns button, .btn-delete-user, .actions button {flex: 1;text-align: center;}}
</style>