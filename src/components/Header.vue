<template>
  <header class="header">
    <div class="header-container">
      <div class="logo" @click="goHome">
        <el-icon class="logo-icon" size="40"><WineCup /></el-icon>
        <div class="logo-text">
          <h1>贵州茅台</h1>
          <span>GUIZHOU MAOTAI</span>
        </div>
      </div>

      <nav class="nav-menu">
        <router-link 
          v-for="item in navItems" 
          :key="item.path" 
          :to="item.path"
          class="nav-item"
          :class="{ active: $route.path === item.path }"
        >
          {{ item.name }}
        </router-link>
      </nav>

      <div class="header-actions">
        <el-input
          v-model="searchQuery"
          placeholder="搜索产品..."
          class="search-input"
          clearable
          @keyup.enter="handleSearch"
          @clear="handleSearch"
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>

        <div class="action-item" @click="toggleFavorites">
          <el-badge :value="favoritesStore.totalItems" :max="99" class="badge">
            <el-icon size="22"><Star /></el-icon>
          </el-badge>
          <span class="action-text">收藏</span>
        </div>

        <div class="action-item" @click="toggleCompare">
          <el-badge :value="compareStore.totalItems" :max="4" class="badge">
            <el-icon size="22"><Rank /></el-icon>
          </el-badge>
          <span class="action-text">对比</span>
        </div>

        <div class="action-item" @click="toggleCart">
          <el-badge :value="cartStore.totalItems" :max="99" class="badge">
            <el-icon size="22"><ShoppingCart /></el-icon>
          </el-badge>
          <span class="action-text">购物车</span>
        </div>

        <el-icon class="menu-toggle" @click="mobileMenuOpen = !mobileMenuOpen">
          <Menu v-if="!mobileMenuOpen" />
          <Close v-else />
        </el-icon>
      </div>
    </div>

    <Transition name="slide-down">
      <div v-if="mobileMenuOpen" class="mobile-menu">
        <router-link 
          v-for="item in navItems" 
          :key="item.path" 
          :to="item.path"
          class="mobile-nav-item"
          @click="mobileMenuOpen = false"
        >
          {{ item.name }}
        </router-link>
      </div>
    </Transition>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useFavoritesStore } from '@/stores/favorites'
import { useCompareStore } from '@/stores/compare'

const router = useRouter()
const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()
const compareStore = useCompareStore()

const searchQuery = ref('')
const mobileMenuOpen = ref(false)

const navItems = [
  { path: '/', name: '首页' },
  { path: '/products', name: '产品中心' },
  { path: '/brand', name: '品牌故事' },
  { path: '/news', name: '新闻动态' },
  { path: '/stores', name: '门店查询' }
]

function goHome() {
  router.push('/')
}

function toggleCart() {
  cartStore.toggleCart()
}

function toggleFavorites() {
  router.push('/favorites')
}

function toggleCompare() {
  router.push('/compare')
}

function handleSearch() {
  if (searchQuery.value.trim()) {
    router.push({
      path: '/products',
      query: { search: searchQuery.value.trim() }
    })
  }
}
</script>

<style lang="scss" scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 1000;
  background: linear-gradient(180deg, $ink-black 0%, $ink-dark 100%);
  box-shadow: $shadow-md;
  border-bottom: 1px solid $gold;

  .header-container {
    max-width: 1400px;
    margin: 0 auto;
    padding: 0 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 80px;
  }

  .logo {
    display: flex;
    align-items: center;
    gap: 12px;
    cursor: pointer;
    transition: transform $transition-normal;

    &:hover {
      transform: scale(1.02);
    }

    .logo-icon {
      color: $gold;
    }

    .logo-text {
      h1 {
        font-size: 22px;
        color: $gold;
        font-weight: 700;
        margin: 0;
        letter-spacing: 2px;
      }

      span {
        font-size: 10px;
        color: $text-light;
        letter-spacing: 1px;
      }
    }
  }

  .nav-menu {
    display: flex;
    gap: 8px;

    .nav-item {
      padding: 8px 20px;
      color: $white;
      font-size: 16px;
      font-weight: 500;
      transition: all $transition-normal;
      border-radius: $border-radius-md;
      position: relative;

      &:hover {
        color: $gold;
        background: rgba($gold, 0.1);
      }

      &.active {
        color: $gold;
        background: rgba($gold, 0.15);

        &::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 30px;
          height: 2px;
          background: $gold;
        }
      }
    }
  }

  .header-actions {
    display: flex;
    align-items: center;
    gap: 20px;

    .search-input {
      width: 180px;

      :deep(.el-input__wrapper) {
        background: rgba($white, 0.1);
        border: 1px solid rgba($white, 0.2);
        box-shadow: none;
        transition: all $transition-normal;

        &:hover,
        &.is-focus {
          background: rgba($white, 0.15);
          border-color: $gold;
        }
      }

      :deep(.el-input__inner) {
        color: $white;

        &::placeholder {
          color: $text-light;
        }
      }
    }

    .action-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      cursor: pointer;
      transition: all $transition-normal;
      position: relative;

      &:hover {
        .el-icon {
          color: $gold;
        }

        .action-text {
          color: $gold;
        }
      }

      .badge {
        :deep(.el-badge__content) {
          background: $primary-red;
          border-color: $primary-red;
        }
      }

      .el-icon {
        color: $white;
        transition: color $transition-normal;
      }

      .action-text {
        font-size: 12px;
        color: $text-light;
        margin-top: 4px;
        transition: color $transition-normal;
      }
    }

    .menu-toggle {
      display: none;
      color: $white;
      font-size: 24px;
      cursor: pointer;
    }
  }

  .mobile-menu {
    background: $ink-dark;
    border-top: 1px solid rgba($gold, 0.3);
    padding: 20px;

    .mobile-nav-item {
      display: block;
      padding: 15px 20px;
      color: $white;
      font-size: 16px;
      border-radius: $border-radius-md;
      transition: all $transition-normal;

      &:hover {
        background: rgba($gold, 0.1);
        color: $gold;
      }
    }
  }
}

.slide-down-enter-active,
.slide-down-leave-active {
  transition: all $transition-normal;
}

.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  max-height: 0;
}

@media (max-width: 1024px) {
  .header {
    .nav-menu {
      display: none;
    }

    .header-actions {
      .search-input,
      .action-item {
        display: none;
      }

      .menu-toggle {
        display: block;
      }
    }
  }
}
</style>
