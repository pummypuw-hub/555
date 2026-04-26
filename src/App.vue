<template>
  <div class="app">
    <Header />
    <main class="main-content">
      <router-view />
    </main>
    <Footer />
    <ProductDetail v-if="productDetailStore.showDetail" />
    <CartSidebar v-if="cartStore.showCart" />
  </div>
</template>

<script setup>
import { useProductDetailStore } from '@/stores/productDetail'
import { useCartStore } from '@/stores/cart'
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
import ProductDetail from '@/components/ProductDetail.vue'
import CartSidebar from '@/components/CartSidebar.vue'

const productDetailStore = useProductDetailStore()
const cartStore = useCartStore()
</script>

<style lang="scss" scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
}
</style>
