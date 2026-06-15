import { createRouter, createWebHistory } from 'vue-router'
import home from './components/home.vue'
import Admin from './components/admin.vue'
import ProductPage from './components/ProductPage.vue' 
import Catalog from './components/Catalog.vue'
import NotFound from './components/404.vue' 
import { useUsers } from "./composable/useUsers" 
import Login from './components/Login.vue'
import Registor from './components/Register.vue'
import Cart from './components/Cart.vue' 
import Favorites from './components/Favorites.vue'

const routes = [
  { path: '/', name: 'home', component: home },
  { path: '/catalog', name: 'Catalog', component: Catalog },
  { path: '/product/:id', name: 'product', component: ProductPage, props: true },
  { path: '/favorites', name: 'Favorites', component: Favorites },
  { path: '/cart', name: 'Cart', component: Cart },

  {
    path: '/auth',
    name: 'auth',
    children: [
      { path: 'login', name: 'Login', component: Login },
      { path: 'register', name: 'Registor', component: Registor }
    ]
  },

  { 
    path: '/admin', 
    name: 'admin', 
    component: Admin, 
    meta: { requiresAdmin: true } 
  },
  { path: '/404', name: 'NotFound', component: NotFound },
  { path: '/:pathMatch(.*)*', redirect: '/404' }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Навигационная защита (Guard)
router.beforeEach(function(to, from, next) {
  const { currentUser } = useUsers()
  
  // 1. ПРОВЕРКА ДЛЯ КОРЗИНЫ: если идем в Cart и не залогинены — кидаем на 404
  if (to.name === 'Cart' && !currentUser.value) {
    next({ name: 'NotFound' })
  } 
  // 2. ПРОВЕРКА АДМИНА: если нужен админ, а прав нет — кидаем на 404
  else if (to.meta.requiresAdmin && !currentUser.value?.admin) {
    next({ name: 'NotFound' })
  } 
  // В остальных случаях пускаем дальше
  else {
    next()
  }
});

export default router