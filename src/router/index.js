import { createRouter, createWebHistory } from 'vue-router';
import Home from '@/views/Home.vue';
import Login from '@/views/Login.vue';
import Signin from '@/views/Signin.vue';
import Coupons from '@/views/Coupons.vue';
import NotFound from '@/views/NotFound.vue';

const routes = [
  {
    path: '/',
    name: 'Not Found',
    component: NotFound
  },
  {
    path: '/admin-dashboard',
    name: 'Home',
    component: Home
  },
  {
    path: '/admin-coupons',
    name: 'Coupons',
    component: Coupons
  },
  {
    path: '/admin-login',
    name: 'Login',
    component: Login
  },
  {
    path: '/admin-signin',
    name: 'Signin',
    component: Signin
  }
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
});

// 未ログイン時はログイン画面にリダイレクト
router.beforeEach((to, from, next) => {
  const isAuthenticated = false; // ここで認証状態をチェックするロジックを追加
  if (to.matched.some(record => record.meta.requiresAuth) && !isAuthenticated) {
    next({ name: 'Login' });
  } else {
    next();
  }
});

export default router;