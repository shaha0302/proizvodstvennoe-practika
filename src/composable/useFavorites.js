import { ref, watch } from 'vue';

// Загружаем данные из localStorage сразу при запуске
const savedFavorites = localStorage.getItem('user_favorites');
const favorites = ref(savedFavorites ? JSON.parse(savedFavorites) : []);

// Следим за изменениями и сохраняем их автоматически
watch(favorites, function(newVal) {
  localStorage.setItem('user_favorites', JSON.stringify(newVal));
}, { deep: true });

export function useFavorites() {
  // Проверка: есть ли уже товар в избранном?
  function isFavorite(productId) {
    return favorites.value.some(function(item) {
      return item.id === productId;
    });
  }

  // Добавить или удалить (переключатель)
  function toggleFavorite(product) {
    const index = favorites.value.findIndex(function(item) {
      return item.id === product.id;
    });

    if (index === -1) {
      favorites.value.push(product); // Если нет — добавляем
    } else {
      favorites.value.splice(index, 1); // Если есть — удаляем
    }
  }

  return { favorites, toggleFavorite, isFavorite };
}