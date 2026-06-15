import { ref, watch } from 'vue'

const allData = localStorage.getItem('all_users');
const users = ref(allData ? JSON.parse(allData) : []);

const currentData = localStorage.getItem('current_user');
const currentUser = ref(currentData ? JSON.parse(currentData) : null);

watch(users, function(newValues) {
  const text = JSON.stringify(newValues);
  localStorage.setItem('all_users', text);
}, { deep: true });

export function useUsers() {

  function setUser(userData) {
    currentUser.value = userData;
    if (userData) {
      localStorage.setItem('current_user', JSON.stringify(userData));
    } else {
      localStorage.removeItem('current_user');
    }
  }

  // --- ДОБАВЛЯЕМ ЭТУ ФУНКЦИЮ ---
  function removeUser(login) {
    // Ищем пользователя в массиве по его логину
    const index = users.value.findIndex(function(u) {
      return u.login === login;
    });

    // Если нашли — удаляем из массива (watch сам обновит localStorage)
    if (index !== -1) {
      users.value.splice(index, 1);
    }
  }

  function saveToStorage() {
    localStorage.setItem('all_users', JSON.stringify(users.value));
  }

  return {
    users,
    currentUser,
    setUser,
    saveToStorage,
    removeUser 
  };
}