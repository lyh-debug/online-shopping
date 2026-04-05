import { createRouter, createWebHashHistory } from 'vue-router'
import home from '../views/home/index.vue'
const routes = [
    {
        path: '/',
        name: 'home',
        redirect: '/',
        component: home,
        children: [
            {
                path: '/',
                name: 'about-home',
                component: () => import('../views/aobut-home/index.vue'),
            },
            {
                path: '/list',
                name: 'list',
                component: () => import('../views/list/index.vue'),
            },
            {
                path: '/list-info',
                name: 'listInfo',
                component: () => import('../views/list/compoent/list-info.vue'),
            },
            {
                path: '/order',
                name: 'order',
                component: () => import('../views/order/index.vue'),
            },
            {
                path: '/about-us',
                name: 'about-us',
                component: () => import('../views/about-us/index.vue'),
            },
        ],
    },
]

const router = createRouter({
    routes,
    history: createWebHashHistory(),
})

export default router
