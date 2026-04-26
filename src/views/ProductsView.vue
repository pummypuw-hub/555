<template>
  <div class="products-view">
    <div class="page-header">
      <div class="container">
        <h1>产品中心</h1>
        <p>探索茅台系列佳酿，品味酱香传奇</p>
      </div>
    </div>

    <div class="content-section">
      <div class="container">
        <div class="filter-section">
          <div class="filter-row">
            <span class="filter-label">分类：</span>
            <el-radio-group v-model="selectedCategory" size="large">
              <el-radio-button 
                v-for="cat in productCategories" 
                :key="cat.id" 
                :label="cat.id"
              >
                {{ cat.name }}
              </el-radio-button>
            </el-radio-group>
          </div>

          <div class="search-row">
            <el-input
              v-model="searchKeyword"
              placeholder="搜索产品名称..."
              class="search-input"
              clearable
              @clear="handleSearch"
            >
              <template #prefix>
                <el-icon><Search /></el-icon>
              </template>
            </el-input>

            <el-select v-model="sortBy" placeholder="排序方式" class="sort-select" @change="handleSort">
              <el-option label="默认排序" value="default" />
              <el-option label="价格从低到高" value="price-asc" />
              <el-option label="价格从高到低" value="price-desc" />
              <el-option label="销量优先" value="sales" />
            </el-select>
          </div>
        </div>

        <div class="results-info">
          <span>共 <strong>{{ filteredProducts.length }}</strong> 个产品</span>
        </div>

        <div class="products-grid">
          <div 
            v-for="product in filteredProducts" 
            :key="product.id" 
            class="product-card hover-lift"
            @click="openProductDetail(product)"
          >
            <div class="product-image">
              <img :src="product.image" :alt="product.name" class="lazy-image" />
              <div class="product-badges">
                <span v-if="product.hot" class="badge hot">热销</span>
                <span v-if="product.new" class="badge new">新品</span>
              </div>
              <div class="product-actions">
                <el-icon 
                  class="action-icon"
                  :class="{ favorited: favoritesStore.isFavorite(product.id) }"
                  @click.stop="toggleFavorite(product)"
                >
                  <Star :fill="favoritesStore.isFavorite(product.id)" />
                </el-icon>
                <el-icon 
                  class="action-icon"
                  :class="{ 'in-compare': compareStore.isInCompare(product.id) }"
                  @click.stop="addCompare(product)"
                >
                  <Rank />
                </el-icon>
              </div>
            </div>
            <div class="product-info">
              <span class="product-category">{{ product.categoryName }}</span>
              <h3 class="product-name">{{ product.name }}</h3>
              <p class="product-spec">{{ product.specification }}</p>
              <div class="product-price">
                <span class="current-price">¥{{ product.price }}</span>
                <span v-if="product.originalPrice > product.price" class="original-price">
                  ¥{{ product.originalPrice }}
                </span>
              </div>
              <el-button 
                type="primary" 
                size="small" 
                class="btn-add-cart"
                @click.stop="addCart(product)"
              >
                <el-icon><ShoppingCart /></el-icon>
                加入购物车
              </el-button>
            </div>
          </div>
        </div>

        <el-empty v-if="filteredProducts.length === 0" description="没有找到匹配的产品" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useFavoritesStore } from '@/stores/favorites'
import { useCompareStore } from '@/stores/compare'
import { useCartStore } from '@/stores/cart'
import { useProductDetailStore } from '@/stores/productDetail'
import { products, productCategories } from '@/data/products'

const route = useRoute()
const favoritesStore = useFavoritesStore()
const compareStore = useCompareStore()
const cartStore = useCartStore()
const productDetailStore = useProductDetailStore()

const selectedCategory = ref('all')
const searchKeyword = ref('')
const sortBy = ref('default')

const filteredProducts = computed(() => {
  let result = [...products]

  if (selectedCategory.value !== 'all') {
    result = result.filter(p => p.category === selectedCategory.value)
  }

  if (searchKeyword.value.trim()) {
    const keyword = searchKeyword.value.trim().toLowerCase()
    result = result.filter(p => 
      p.name.toLowerCase().includes(keyword) ||
      p.categoryName.toLowerCase().includes(keyword)
    )
  }

  switch (sortBy.value) {
    case 'price-asc':
      result.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      result.sort((a, b) => b.price - a.price)
      break
    case 'sales':
      result.sort((a, b) => (b.hot ? 1 : 0) - (a.hot ? 1 : 0))
      break
  }

  return result
})

function openProductDetail(product) {
  productDetailStore.openDetail(product)
}

function toggleFavorite(product) {
  favoritesStore.toggleFavorite(product)
  ElMessage.success({
    message: favoritesStore.isFavorite(product.id) ? '已收藏' : '已取消收藏',
    duration: 2000
  })
}

function addCompare(product) {
  if (compareStore.isInCompare(product.id)) {
    compareStore.removeFromCompare(product.id)
    ElMessage.success({
      message: '已从对比列表移除',
      duration: 2000
    })
  } else {
    const result = compareStore.addToCompare(product)
    if (result.success) {
      ElMessage.success({
        message: result.message,
        duration: 2000
      })
    } else {
      ElMessage.warning({
        message: result.message,
        duration: 2000
      })
    }
  }
}

function addCart(product) {
  cartStore.addToCart(product, 1)
  ElMessage.success({
    message: '已加入购物车',
    duration: 2000
  })
}

function handleSearch() {
}

function handleSort() {
}

watch(() => route.query.search, (newSearch) => {
  if (newSearch) {
    searchKeyword.value = newSearch
  }
}, { immediate: true })

onMounted(() => {
  if (route.query.search) {
    searchKeyword.value = route.query.search
  }
})
</script>

<style lang="scss" scoped>
.products-view {
  .page-header {
    background: linear-gradient(135deg, $primary-red 0%, $primary-red-dark 100%);
    padding: 80px 0;
    text-align: center;
    position: relative;
    overflow: hidden;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300' viewBox='0 0 300 300'%3E%3Ccircle cx='150' cy='150' r='120' fill='none' stroke='%23D4AF37' stroke-width='1' opacity='0.15'/%3E%3Ccircle cx='150' cy='150' r='90' fill='none' stroke='%23D4AF37' stroke-width='1' opacity='0.2'/%3E%3Ccircle cx='150' cy='150' r='60' fill='none' stroke='%23D4AF37' stroke-width='1' opacity='0.25'/%3E%3C/svg%3E");
      background-size: 300px;
      opacity: 0.4;
    }

    .container {
      position: relative;
    }

    h1 {
      font-size: 42px;
      color: $white;
      margin: 0 0 15px 0;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
    }

    p {
      font-size: 18px;
      color: rgba($white, 0.9);
      margin: 0;
    }
  }

  .content-section {
    padding: 50px 0;
    background: $light-gray;
    min-height: calc(100vh - 400px);
  }

  .filter-section {
    background: $white;
    padding: 25px 30px;
    border-radius: $border-radius-lg;
    margin-bottom: 30px;
    box-shadow: $shadow-sm;

    .filter-row {
      display: flex;
      align-items: center;
      gap: 15px;
      margin-bottom: 20px;

      &:last-child {
        margin-bottom: 0;
      }

      .filter-label {
        font-weight: 600;
        color: $text-primary;
        white-space: nowrap;
      }
    }

    .search-row {
      display: flex;
      gap: 15px;
      align-items: center;

      .search-input {
        flex: 1;
        max-width: 400px;
      }

      .sort-select {
        width: 160px;
      }
    }
  }

  .results-info {
    margin-bottom: 20px;
    color: $text-secondary;
    font-size: 14px;

    strong {
      color: $primary-red;
      font-size: 18px;
    }
  }

  .products-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 25px;
  }

  .product-card {
    background: $white;
    border-radius: $border-radius-lg;
    overflow: hidden;
    cursor: pointer;
    transition: all $transition-normal;
    border: 1px solid $border-color;
    position: relative;

    .product-image {
      height: 260px;
      background: $light-gray;
      position: relative;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;

      img {
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
        transition: transform $transition-slow;
      }

      &:hover img {
        transform: scale(1.05);
      }

      .product-badges {
        position: absolute;
        top: 15px;
        left: 15px;
        display: flex;
        flex-direction: column;
        gap: 5px;

        .badge {
          padding: 4px 12px;
          border-radius: $border-radius-sm;
          font-size: 12px;
          font-weight: 600;
          color: $white;

          &.hot {
            background: $primary-red;
          }

          &.new {
            background: $gold;
            color: $ink-black;
          }
        }
      }

      .product-actions {
        position: absolute;
        top: 15px;
        right: 15px;
        display: flex;
        flex-direction: column;
        gap: 10px;
        opacity: 0;
        transform: translateY(-20px);
        transition: all $transition-normal;
      }

      &:hover .product-actions {
        opacity: 1;
        transform: translateY(0);
      }

      .action-icon {
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba($white, 0.9);
        border-radius: 50%;
        font-size: 18px;
        color: $text-secondary;
        transition: all $transition-normal;
        box-shadow: $shadow-sm;

        &:hover {
          background: $primary-red;
          color: $white;
          transform: scale(1.1);
        }

        &.favorited {
          color: $primary-red;
        }

        &.in-compare {
          color: $gold;
        }
      }
    }

    .product-info {
      padding: 20px;

      .product-category {
        display: inline-block;
        padding: 2px 10px;
        background: rgba($primary-red, 0.1);
        color: $primary-red;
        font-size: 12px;
        border-radius: $border-radius-sm;
        margin-bottom: 10px;
      }

      .product-name {
        font-size: 15px;
        color: $text-primary;
        margin: 0 0 8px 0;
        line-height: 1.5;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }

      .product-spec {
        font-size: 13px;
        color: $text-light;
        margin: 0 0 12px 0;
      }

      .product-price {
        display: flex;
        align-items: baseline;
        gap: 10px;
        margin-bottom: 15px;

        .current-price {
          font-size: 22px;
          font-weight: 700;
          color: $primary-red;
        }

        .original-price {
          font-size: 14px;
          color: $text-light;
          text-decoration: line-through;
        }
      }

      .btn-add-cart {
        width: 100%;
        background: linear-gradient(135deg, $primary-red 0%, $primary-red-dark 100%);
        border: none;
        font-weight: 500;

        &:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba($primary-red, 0.4);
        }
      }
    }
  }
}

@media (max-width: 1200px) {
  .products-view {
    .products-grid {
      grid-template-columns: repeat(3, 1fr);
    }
  }
}

@media (max-width: 992px) {
  .products-view {
    .filter-section {
      .filter-row {
        flex-wrap: wrap;
      }

      .search-row {
        flex-wrap: wrap;

        .search-input {
          max-width: 100%;
        }
      }
    }

    .products-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }
}

@media (max-width: 576px) {
  .products-view {
    .page-header {
      padding: 50px 0;

      h1 {
        font-size: 28px;
      }

      p {
        font-size: 14px;
      }
    }

    .products-grid {
      grid-template-columns: 1fr;
    }
  }
}
</style>
