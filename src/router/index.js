import { createRouter, createWebHistory } from 'vue-router'
import Admin from '@/Components/Admin.vue'
import Home from '@/Components/Home.vue'
import Login from '@/Components/Login.vue'
import Orders from '@/Components/Orders.vue'
import ProductDetails from '@/Components/ProductDetails.vue'
import Products from '@/Components/Products.vue'
import Profile from '@/Components/Profile.vue'
import SignUp from '@/Components/SignUp.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      name: 'home',
      path: '/',
      component: Home
    },
    {
      name: 'products',
      path: '/products',
      component: Products
    },
    {
      name: 'productdetails',
      path: '/productdetails',
      component: ProductDetails
    },
    {
      name: 'orders',
      path: '/orders',
      component: Orders
    },
    {
      name: 'admin',
      path: '/admin',
      component: Admin
    },
    {
      name: 'login',
      path: '/login',
      component: Login
    },
    {
      name: 'signup',
      path: '/signup',
      component: SignUp
    },
    {
      name: 'profile',
      path: '/profile',
      component: Profile
    }
  ],
})

export default router
