import { createRouter, createWebHistory } from 'vue-router';
import Home from '@/views/Home.vue';
import Coupons from '@/views/Coupons.vue';
import Stores from '../views/Stores.vue';
import Contacts from '../views/Contacts.vue';
import NotFound from '@/views/NotFound.vue';
import Login from '@/views/Login.vue';
import Register from '@/views/Register.vue';
import { getAuth } from "firebase/auth";

const routes = [
  // メイン画面
  {
    path: '/admin-dashboard',
    name: 'Home',
    component: Home,
    meta: { requiresAuth: true }
  },
  {
    path: '/admin-coupons',
    name: 'Coupons',
    component: Coupons,
    meta: { requiresAuth: true }
  },
  {
    path: '/admin-stores',
    name: 'Stores',
    component: Stores,
    meta: { requiresAuth: true }
  },
  {
    path: '/admin-contacts',
    name: 'Contacts',
    component: Contacts,
    meta: { requiresAuth: true }
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/register',
    name: 'Register',
    component: Register
  },
  {
    path: '/',
    name: 'Not Found',
    component: NotFound
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: { name: 'Not Found' }
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
});

// 未ログイン時はログイン画面にリダイレクト
router.beforeEach((to, from, next) => {
  const auth = getAuth();
  const isAuthenticated = auth.currentUser !== null;

  if (to.matched.some(record => record.meta.requiresAuth) && !isAuthenticated) {
    next({ name: 'Login' });
  } else {
    next();
  }
});

export default router;