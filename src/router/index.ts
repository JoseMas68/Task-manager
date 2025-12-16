import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { supabase } from '../lib/supabase'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: HomeView
        },
        {
            path: '/auth/login',
            name: 'login',
            component: () => import('../views/Auth/LoginView.vue')
        },
        {
            path: '/auth/register',
            name: 'register',
            component: () => import('../views/Auth/RegisterView.vue')
        },
        {
            path: '/dashboard',
            name: 'dashboard',
            component: () => import('../views/DashboardView.vue'),
            meta: { requiresAuth: true }
        }
    ]
})

router.beforeEach(async (to, from, next) => {
    const { data: { session } } = await supabase.auth.getSession()

    if (to.meta.requiresAuth && !session) {
        next('/auth/login')
    } else if (session && (to.path === '/auth/login' || to.path === '/auth/register')) {
        next('/dashboard')
    } else {
        next()
    }
})

export default router
