import { useAuth } from '@/composable/useAuth'
import { createRouter, createWebHistory } from 'vue-router'

const { loggedIn, checkAuth } = useAuth()

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior: () => ({ top: 0, behavior: 'smooth' }),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/Home.vue'),
      meta: { layout: 'content', requiresAuth: true }
    },
    {
      path: '/blank',
      name: 'blank',
      component: () => import('@/views/Blank.vue'),
      meta: { layout: 'blank' },
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/Login.vue'),
      meta: { layout: 'blank', redirectIfLoggedIn: true }
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('@/views/Register.vue'),
      meta: { layout: 'blank' },
    },
    {
      path: '/forgot-password',
      name: 'forgot-password',
      component: () => import('@/views/ForgotPassword.vue'),
      meta: { layout: 'blank' },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: () => import('@/views/NotFound.vue'),
      meta: { layout: 'blank' },
    },
  ],
})

router.beforeEach(async (to, from, next) => {
  if (!loggedIn.value) {
    await checkAuth()
  }
  if (to.meta.requiresAuth && !loggedIn.value) {
    return next({ name: 'login' })
  }
  if (to.meta.redirectIfLoggedIn && loggedIn.value) {
    return next({ name: 'home' })
  }

  next()
})

export default router
