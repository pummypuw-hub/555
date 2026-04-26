import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import ProductsView from '@/views/ProductsView.vue'
import BrandView from '@/views/BrandView.vue'
import NewsView from '@/views/NewsView.vue'
import NewsDetailView from '@/views/NewsDetailView.vue'
import StoresView from '@/views/StoresView.vue'
import CartView from '@/views/CartView.vue'
import FavoritesView from '@/views/FavoritesView.vue'
import CompareView from '@/views/CompareView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: '首页 - 贵州茅台' }
  },
  {
    path: '/products',
    name: 'products',
    component: ProductsView,
    meta: { title: '产品中心 - 贵州茅台' }
  },
  {
    path: '/brand',
    name: 'brand',
    component: BrandView,
    meta: { title: '品牌故事 - 贵州茅台' }
  },
  {
    path: '/news',
    name: 'news',
    component: NewsView,
    meta: { title: '新闻动态 - 贵州茅台' }
  },
  {
    path: '/news/:id',
    name: 'newsDetail',
    component: NewsDetailView,
    meta: { title: '新闻详情 - 贵州茅台' }
  },
  {
    path: '/stores',
    name: 'stores',
    component: StoresView,
    meta: { title: '门店查询 - 贵州茅台' }
  },
  {
    path: '/cart',
    name: 'cart',
    component: CartView,
    meta: { title: '购物车 - 贵州茅台' }
  },
  {
    path: '/favorites',
    name: 'favorites',
    component: FavoritesView,
    meta: { title: '我的收藏 - 贵州茅台' }
  },
  {
    path: '/compare',
    name: 'compare',
    component: CompareView,
    meta: { title: '产品对比 - 贵州茅台' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

router.beforeEach((to, from, next) => {
  document.title = to.meta.title || '贵州茅台'
  next()
})

export default router
