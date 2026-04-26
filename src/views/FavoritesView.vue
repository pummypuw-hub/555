<template>
  <div class="favorites-view">
    <div class="page-header">
      <div class="container">
        <h1>我的收藏</h1>
        <p>共收藏 {{ favoritesStore.totalItems }} 件商品</p>
      </div>
    </div>

    <div class="content-section">
      <div class="container">
        <template v-if="favoritesStore.items.length > 0">
          <div class="favorites-toolbar">
            <span>已收藏 {{ favoritesStore.totalItems }} 件商品</span>
            <el-button type="danger" text @click="clearFavorites">
              <el-icon><Delete /></el-icon>
              清空收藏
            </el-button>
          </div>

          <div class="favorites-grid">
            <div 
              v-for="item in favoritesStore.items" 
              :key="item.id" 
              class="product-card hover-lift"
              @click="viewProduct(item.id)"
            >
              <div class="product-image">
                <img :src="item.image" :alt="item.name" />
                <div class="product-actions">
                  <el-icon 
                    class="action-icon favorited"
                    @click.stop="removeFromFavorites(item.id)"
                  >
                    <Star fill="currentColor" />
                  </el-icon>
                </div>
              </div>
              <div class="product-info">
                <span class="product-category">{{ item.category }}</span>
                <h3 class="product-name">{{ item.name }}</h3>
                <div class="product-price">
                  <span class="current-price">¥{{ item.price }}</span>
                </div>
                <el-button 
                  type="primary" 
                  size="small" 
                  class="btn-add-cart"
                  @click.stop="addCart(item)"
                >
                  <el-icon><ShoppingCart /></el-icon>
                  加入购物车
                </el-button>
              </div>
            </div>
          </div>
        </template>

        <template v-else>
          <div class="empty-favorites">
            <el-icon size="120"><Star /></el-icon>
            <h2>收藏夹是空的</h2>
            <p>快去收藏您喜欢的商品吧</p>
            <el-button type="primary" size="large" @click="goToProducts">
              去逛逛
            </el-button>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useFavoritesStore } from '@/stores/favorites'
import { useCartStore } from '@/stores/cart'
import { useProductDetailStore } from '@/stores/productDetail'
import { products } from '@/data/products'

const router = useRouter()
const favoritesStore = useFavoritesStore()
const cartStore = useCartStore()
const productDetailStore = useProductDetailStore()

function viewProduct(productId) {
  const product = products.find(p => p.id === productId)
  if (product) {
    productDetailStore.openDetail(product)
  }
}

function removeFromFavorites(productId) {
  ElMessageBox.confirm('确定要取消收藏吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    favoritesStore.removeFromFavorites(productId)
    ElMessage.success({
      message: '已取消收藏',
      duration: 2000
    })
  }).catch(() => {})
}

function clearFavorites() {
  ElMessageBox.confirm('确定要清空所有收藏吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    favoritesStore.clearFavorites()
    ElMessage.success({
      message: '已清空收藏',
      duration: 2000
    })
  }).catch(() => {})
}

function addCart(item) {
  const product = products.find(p => p.id === item.id)
  if (product) {
    cartStore.addToCart(product, 1)
    ElMessage.success({
      message: '已加入购物车',
      duration: 2000
    })
  }
}

function goToProducts() {
  router.push('/products')
}
</script>

<style lang="scss" scoped>
.favorites-view {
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

  .favorites-toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: $white;
    padding: 20px 30px;
    border-radius: $border-radius-lg;
    margin-bottom: 30px;
    box-shadow: $shadow-sm;

    span {
      color: $text-secondary;
      font-size: 14px;
    }
  }

  .favorites-grid {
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

      .product-actions {
        position: absolute;
        top: 15px;
        right: 15px;
        display: flex;
        flex-direction: column;
        gap: 10px;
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
        margin: 0 0 12px 0;
        line-height: 1.5;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }

      .product-price {
        margin-bottom: 15px;

        .current-price {
          font-size: 22px;
          font-weight: 700;
          color: $primary-red;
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

  .empty-favorites {
    background: $white;
    border-radius: $border-radius-lg;
    padding: 80px;
    text-align: center;
    box-shadow: $shadow-sm;

    .el-icon {
      color: $text-light;
      margin-bottom: 30px;
    }

    h2 {
      font-size: 24px;
      color: $text-primary;
      margin: 0 0 15px 0;
    }

    p {
      color: $text-secondary;
      margin: 0 0 30px 0;
    }
  }
}

@media (max-width: 1200px) {
  .favorites-view {
    .favorites-grid {
      grid-template-columns: repeat(3, 1fr);
    }
  }
}

@media (max-width: 992px) {
  .favorites-view {
    .favorites-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }
}

@media (max-width: 576px) {
  .favorites-view {
    .page-header {
      padding: 50px 0;

      h1 {
        font-size: 28px;
      }

      p {
        font-size: 14px;
      }
    }

    .favorites-grid {
      grid-template-columns: 1fr;
    }
  }
}
</style>
