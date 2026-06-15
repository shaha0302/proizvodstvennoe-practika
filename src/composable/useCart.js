import { ref, watch } from 'vue'

// 1. Загружаем сохраненную корзину из памяти браузера
const savedCart = localStorage.getItem('user_cart')
const cart = ref(savedCart ? JSON.parse(savedCart) : [])

// 2. Следим за изменениями корзины и сохраняем их в localStorage автоматически
watch(cart, function(newVal) {
  localStorage.setItem('user_cart', JSON.stringify(newVal))
}, { deep: true })

export function useCart() {
  
  // Обновленная функция добавления: проверяет, есть ли товар, и меняет количество
  function addToCart(product) {
    // Ищем товар в корзине по ID
    const existingItem = cart.value.find(function(item) {
      return item.id === product.id
    })

    if (existingItem) {
      // Если товар уже есть, увеличиваем его количество
      // Используем Number() на случай, если пришло строкой, и ставим 1 по умолчанию
      existingItem.quantity = (Number(existingItem.quantity) || 1) + 1
    } else {
      // Если товара нет, добавляем его с новым свойством quantity
      cart.value.push({ ...product, quantity: 1 })
    }
  }

  // Функция удаления одного конкретного товара по его ID
  function removeFromCart(productId) {
    cart.value = cart.value.filter(function(item) {
      return item.id !== productId
    })
  }

  // ФУНКЦИЯ ОЧИСТКИ: Делает массив абсолютно пустым
  function clearCart() {
    cart.value = []
  }

  // ВАЖНО: Добавляем clearCart в список возвращаемых функций
  return {
    cart,
    addToCart,
    removeFromCart,
    clearCart // Теперь эта функция доступна в других компонентах
  }
}