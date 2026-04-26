<template>
  <Transition name="modal">
    <div v-if="productDetailStore.showDetail" class="product-detail-modal" @click.self="productDetailStore.closeDetail">
      <div class="modal-content">
        <div class="modal-header">
          <h3>产品详情</h3>
          <el-icon class="close-btn" @click="productDetailStore.closeDetail"><Close /></el-icon>
        </div>

        <div v-if="productDetailStore.currentProduct" class="modal-body">
          <div class="product-gallery">
            <div class="main-image">
              <img 
                :src="currentImage" 
                :alt="productDetailStore.currentProduct.name"
                class="lazy-image"
              />
              <div v-if="productDetailStore.currentProduct.hot" class="badge hot">热销</div>
              <div v-if="productDetailStore.currentProduct.new" class="badge new">新品</div>
            </div>
            <div class="thumbnails">
              <div 
                v-for="(img, index) in productDetailStore.currentProduct.images" 
                :key="index"
                class="thumbnail"
                :class="{ active: currentImageIndex === index }"
                @click="currentImageIndex = index"
              >
                <img :src="img" :alt="`缩略图 ${index + 1}`" />
              </div>
            </div>
          </div>

          <div class="product-info">
            <div class="info-header">
              <span class="category-tag">{{ productDetailStore.currentProduct.categoryName }}</span>
              <h2>{{ productDetailStore.currentProduct.name }}</h2>
              <p class="specification">{{ productDetailStore.currentProduct.specification }}</p>
            </div>

            <div class="price-section">
              <span class="current-price">¥{{ productDetailStore.currentProduct.price }}</span>
              <span v-if="productDetailStore.currentProduct.originalPrice > productDetailStore.currentProduct.price" class="original-price">
                ¥{{ productDetailStore.currentProduct.originalPrice }}
              </span>
              <span 
                v-if="productDetailStore.currentProduct.originalPrice > productDetailStore.currentProduct.price" 
                class="discount-tag"
              >
                {{ Math.round((1 - productDetailStore.currentProduct.price / productDetailStore.currentProduct.originalPrice) * 100) }}% OFF
              </span>
            </div>

            <div class="stock-info">
              <span class="stock">库存：{{ productDetailStore.currentProduct.stock }} 瓶</span>
              <span class="status" :class="{ 'in-stock': productDetailStore.currentProduct.stock > 0, 'out-stock': productDetailStore.currentProduct.stock === 0 }">
                {{ productDetailStore.currentProduct.stock > 0 ? '有货' : '缺货' }}
              </span>
            </div>

            <div class="description-section">
              <h4>产品简介</h4>
              <p>{{ productDetailStore.currentProduct.description }}</p>
            </div>

            <div class="quantity-section">
              <span class="label">数量：</span>
              <el-input-number 
                v-model="quantity" 
                :min="1" 
                :max="productDetailStore.currentProduct.stock"
                size="large"
              />
            </div>

            <div class="action-buttons">
              <el-button 
                type="primary" 
                size="large" 
                class="btn-cart"
                @click="handleAddToCart"
                :disabled="productDetailStore.currentProduct.stock === 0"
              >
                <el-icon><ShoppingCart /></el-icon>
                加入购物车
              </el-button>
              <el-button 
                :type="isFavorite ? 'danger' : 'default'" 
                size="large" 
                class="btn-favorite"
                @click="handleToggleFavorite"
              >
                <el-icon><Star :fill="isFavorite" /></el-icon>
                {{ isFavorite ? '已收藏' : '收藏' }}
              </el-button>
              <el-button 
                :type="isInCompare ? 'warning' : 'default'" 
                size="large" 
                class="btn-compare"
                @click="handleAddToCompare"
              >
                <el-icon><Rank /></el-icon>
                {{ isInCompare ? '已对比' : '对比' }}
              </el-button>
            </div>
          </div>
        </div>

        <div v-if="productDetailStore.currentProduct" class="specifications-section">
          <h4>规格参数</h4>
          <el-table :data="specificationsList" border show-header="false" stripe>
            <el-table-column prop="label" width="150" class-name="spec-label" />
            <el-table-column prop="value" />
          </el-table>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { useProductDetailStore } from '@/stores/productDetail'
import { useCartStore } from '@/stores/cart'
import { useFavoritesStore } from '@/stores/favorites'
import { useCompareStore } from '@/stores/compare'

const productDetailStore = useProductDetailStore()
const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()
const compareStore = useCompareStore()

const quantity = ref(1)
const currentImageIndex = ref(0)

const currentImage = computed(() => {
  return productDetailStore.currentProduct?.images?.[currentImageIndex.value] || productDetailStore.currentProduct?.image
})

const isFavorite = computed(() => {
  return productDetailStore.currentProduct ? favoritesStore.isFavorite(productDetailStore.currentProduct.id) : false
})

const isInCompare = computed(() => {
  return productDetailStore.currentProduct ? compareStore.isInCompare(productDetailStore.currentProduct.id) : false
})

const specificationsList = computed(() => {
  if (!productDetailStore.currentProduct?.specifications) return []
  return Object.entries(productDetailStore.currentProduct.specifications).map(([label, value]) => ({
    label,
    value
  }))
})

function handleAddToCart() {
  if (!productDetailStore.currentProduct) return
  cartStore.addToCart(productDetailStore.currentProduct, quantity.value)
  ElMessage.success({
    message: '已加入购物车',
    duration: 2000
  })
}

function handleToggleFavorite() {
  if (!productDetailStore.currentProduct) return
  favoritesStore.toggleFavorite(productDetailStore.currentProduct)
  ElMessage.success({
    message: isFavorite.value ? '已收藏' : '已取消收藏',
    duration: 2000
  })
}

function handleAddToCompare() {
  if (!productDetailStore.currentProduct) return
  
  if (isInCompare.value) {
    compareStore.removeFromCompare(productDetailStore.currentProduct.id)
    ElMessage.success({
      message: '已从对比列表移除',
      duration: 2000
    })
  } else {
    const result = compareStore.addToCompare(productDetailStore.currentProduct)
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
</script>

<style lang="scss" scoped>
.product-detail-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba($ink-black, 0.8);
  z-index: 2000;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  overflow-y: auto;

  .modal-content {
    background: $white;
    border-radius: $border-radius-lg;
    width: 100%;
    max-width: 1200px;
    max-height: 90vh;
    overflow-y: auto;
    position: relative;

    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 30px;
      border-bottom: 1px solid $border-color;

      h3 {
        margin: 0;
        font-size: 20px;
        color: $primary-red;
      }

      .close-btn {
        font-size: 24px;
        color: $text-light;
        cursor: pointer;
        transition: color $transition-normal;

        &:hover {
          color: $primary-red;
        }
      }
    }

    .modal-body {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 40px;
      padding: 30px;
    }

    .product-gallery {
      .main-image {
        position: relative;
        width: 100%;
        height: 400px;
        background: $light-gray;
        border-radius: $border-radius-md;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;

        img {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
          transition: transform $transition-slow;

          &:hover {
            transform: scale(1.05);
          }
        }

        .badge {
          position: absolute;
          top: 10px;
          left: 10px;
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

      .thumbnails {
        display: flex;
        gap: 10px;
        margin-top: 15px;

        .thumbnail {
          width: 80px;
          height: 80px;
          border: 2px solid $border-color;
          border-radius: $border-radius-sm;
          overflow: hidden;
          cursor: pointer;
          transition: all $transition-normal;
          display: flex;
          align-items: center;
          justify-content: center;

          &:hover {
            border-color: $gold;
          }

          &.active {
            border-color: $primary-red;
            box-shadow: 0 0 0 2px rgba($primary-red, 0.3);
          }

          img {
            max-width: 100%;
            max-height: 100%;
            object-fit: contain;
          }
        }
      }
    }

    .product-info {
      .info-header {
        margin-bottom: 20px;

        .category-tag {
          display: inline-block;
          padding: 4px 12px;
          background: rgba($primary-red, 0.1);
          color: $primary-red;
          font-size: 12px;
          border-radius: $border-radius-sm;
          margin-bottom: 12px;
        }

        h2 {
          font-size: 24px;
          color: $text-primary;
          margin: 0 0 8px 0;
          line-height: 1.4;
        }

        .specification {
          color: $text-secondary;
          font-size: 14px;
        }
      }

      .price-section {
        display: flex;
        align-items: baseline;
        gap: 15px;
        padding: 20px;
        background: $light-gray;
        border-radius: $border-radius-md;
        margin-bottom: 20px;

        .current-price {
          font-size: 32px;
          font-weight: 700;
          color: $primary-red;
        }

        .original-price {
          font-size: 18px;
          color: $text-light;
          text-decoration: line-through;
        }

        .discount-tag {
          padding: 4px 10px;
          background: $primary-red;
          color: $white;
          font-size: 12px;
          border-radius: $border-radius-sm;
          font-weight: 600;
        }
      }

      .stock-info {
        display: flex;
        gap: 20px;
        margin-bottom: 20px;

        .stock {
          color: $text-secondary;
          font-size: 14px;
        }

        .status {
          font-size: 14px;
          font-weight: 600;

          &.in-stock {
            color: #67c23a;
          }

          &.out-stock {
            color: $primary-red;
          }
        }
      }

      .description-section {
        margin-bottom: 25px;

        h4 {
          font-size: 16px;
          color: $text-primary;
          margin-bottom: 10px;
        }

        p {
          color: $text-secondary;
          line-height: 1.8;
          font-size: 14px;
        }
      }

      .quantity-section {
        display: flex;
        align-items: center;
        gap: 15px;
        margin-bottom: 25px;

        .label {
          color: $text-primary;
          font-weight: 500;
        }
      }

      .action-buttons {
        display: flex;
        gap: 15px;

        .btn-cart {
          flex: 1;
          background: linear-gradient(135deg, $primary-red 0%, $primary-red-dark 100%);
          border: none;
          height: 50px;
          font-size: 16px;
          font-weight: 600;

          &:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 20px rgba($primary-red, 0.4);
          }
        }

        .btn-favorite,
        .btn-compare {
          min-width: 100px;
          height: 50px;
          font-size: 14px;
        }
      }
    }

    .specifications-section {
      padding: 0 30px 30px;

      h4 {
        font-size: 18px;
        color: $text-primary;
        margin-bottom: 15px;
        padding-bottom: 10px;
        border-bottom: 2px solid $gold;
        display: inline-block;
      }

      :deep(.el-table) {
        .spec-label {
          background: $light-gray;
          font-weight: 600;
          color: $text-primary;
        }
      }
    }
  }
}

.modal-enter-active,
.modal-leave-active {
  transition: all $transition-normal;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;

  .modal-content {
    transform: scale(0.9);
  }
}

@media (max-width: 768px) {
  .product-detail-modal {
    padding: 10px;

    .modal-content {
      .modal-body {
        grid-template-columns: 1fr;
        gap: 30px;
        padding: 20px;
      }

      .product-gallery {
        .main-image {
          height: 300px;
        }
      }

      .action-buttons {
        flex-wrap: wrap;

        .btn-cart {
          width: 100%;
          order: 1;
        }

        .btn-favorite,
        .btn-compare {
          flex: 1;
          order: 2;
        }
      }
    }
  }
}
</style>
