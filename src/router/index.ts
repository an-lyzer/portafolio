import { createRouter, createWebHistory } from 'vue-router'
const router = createRouter({

    history: createWebHistory(),
    scrollBehavior(to) {
        if (to.hash) {
            return { el: to.hash, behavior: 'smooth' }
        }

        return { top: 0 }
    },
    routes: [
        {
            path: '/',
            name: 'home',
            component: () => import('../components/hero.vue'),
        },
    ]
})

export default router
