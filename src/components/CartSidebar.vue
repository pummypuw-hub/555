<template>
  <Transition name="slide">
    <div v-if="cartStore.showCart" class="cart-sidebar">
      <div class="cart-overlay" @click="cartStore.toggleCart"></div>
      <div class="cart-content">
        <div class="cart-header">
          <h3>
            <el-icon><ShoppingCart /></el-icon>
            购物车 ({{ cartStore.totalItems }})
          </h3>
          <el-icon class="close-btn" @click="cartStore.toggleCart"><Close /></el-icon>
        </div>

        <div class="cart-body">
          <template v-if="cartStore.items.length > 0">
            <div 
              v-for="item in cartStore.items" 
              :key="item.id" 
              class="cart-item"
            >
              <div class="item-image">
                <img :src="item.image" :alt="item.name" />
              </div>
              <div class="item-info">
                <h4 class="item-name">{{ item.name }}</h4>
                <p class="item-spec">{{ item.specification }}</p>
                <div class="item-price-row">
                  <span class="item-price">¥{{ item.price }}</span>
                  <el-input-number 
                    v-model="item.quantity" 
                    :min="1" 
                    size="small"
                    @change="handleQuantityChange(item)"
                  />
                </div>
              </div>
              <el-icon class="remove-btn" @click="handleRemoveItem(item.id)"><Delete /></el-icon>
            </div>
          </template>

          <div v-else class="empty-cart">
            <el-icon size="64"><ShoppingCart /></el-icon>
            <p>购物车是空的</p>
            <el-button type="primary" @click="goToProducts">去逛逛</el-button>
          </div>
        </div>

        <div v-if="cartStore.items.length > 0" class="cart-footer">
          <div class="cart-summary">
            <span class="summary-label">合计：</span>
            <span class="summary-price">¥{{ cartStore.totalPrice.toFixed(2) }}</span>
          </div>
          <div class="cart-actions">
            <el-button type="primary" size="large" class="btn-checkout" @click="goToCart">
              去结算
            </el-button>
            <el-button size="large" class="btn-continue" @click="cartStore.toggleCart">
              继续购物
            </el-button>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useCartStore } from '@/stores/cart'

const router = useRouter()
const cartStore = useCartStore()

function handleQuantityChange(item) {
  cartStore.updateQuantity(item.id, item.quantity)
}

function handleRemoveItem(itemId) {
  cartStore.removeFromCart(itemId)
  ElMessage.success({
    message: '已从购物车移除',
    duration: 2000
  })
}

function goToProducts() {
  cartStore.toggleCart()
  router.push('/products')
}

function goToCart() {
  cartStore.toggleCart()
  router.push('/cart')
}
</script>

<style lang="scss" scoped>
.cart-sidebar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 2001;

  .cart-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba($ink-black, 0.6);
  }

  .cart-content {
    position: absolute;
    top: 0;
    right: 0;
    width: 420px;
    max-width: 100%;
    height: 100%;
    background: $white;
    display: flex;
    flex-direction: column;
    box-shadow: -10px 0 30px rgba(0, 0, 0, 0.2);

    .cart-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 24px;
      border-bottom: 1px solid $border-color;
      background: linear-gradient(135deg, $primary-red 0%, $primary-red-dark 100%);

      h3 {
        display: flex;
        align-items: center;
        gap: 10px;
        margin: 0;
        font-size: 18px;
        color: $white;
      }

      .close-btn {
        font-size: 24px;
        color: $white;
        cursor: pointer;
        transition: transform $transition-normal;

        &:hover {
          transform: rotate(90deg);
        }
      }
    }

    .cart-body {
      flex: 1;
      overflow-y: auto;
      padding: 16px;

      .cart-item {
        display: flex;
        gap: 16px;
        padding: 16px;
        background: $light-gray;
        border-radius: $border-radius-md;
        margin-bottom: 12px;
        position: relative;
        transition: all $transition-normal;

        &:hover {
          box-shadow: $shadow-sm;
        }

        .item-image {
          width: 80px;
          height: 80px;
          background: $white;
          border-radius: $border-radius-sm;
          overflow: hidden;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;

          img {
            max-width: 100%;
            max-height: 100%;
            object-fit: contain;
          }
        }

        .item-info {
          flex: 1;
          min-width: 0;

          .item-name {
            font-size: 14px;
            color: $text-primary;
            margin: 0 0 4px 0;
            line-height: 1.4;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }

          .item-spec {
            font-size: 12px;
            color: $text-light;
            margin: 0 0 10px 0;
          }

          .item-price-row {
            display: flex;
            justify-content: space-between;
            align-items: center;

            .item-price {
              font-size: 16px;
              font-weight: 700;
              color: $primary-red;
            }
          }
        }

        .remove-btn {
          position: absolute;
          top: 12px;
          right: 12px;
          font-size: 18px;
          color: $text-light;
          cursor: pointer;
          transition: color $transition-normal;

          &:hover {
            color: $primary-red;
          }
        }
      }

      .empty-cart {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        height: 100%;
        color: $text-light;
        text-align: center;

        .el-icon {
          margin-bottom: 20px;
          opacity: 0.5;
        }

        p {
          margin-bottom: 20px;
          font-size: 16px;
        }
      }
    }

    .cart-footer {
      padding: 20px 24px;
      border-top: 1px solid $border-color;
      background: $white;

      .cart-summary {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 16px;

        .summary-label {
          font-size: 16px;
          color: $text-primary;
        }

        .summary-price {
          font-size: 24px;
          font-weight: 700;
          color: $primary-red;
        }
      }

      .cart-actions {
        display: flex;
        gap: 12px;

        .btn-checkout {
          flex: 1;
          background: linear-gradient(135deg, $primary-red 0%, $primary-red-dark 100%);
          border: none;
          font-weight: 600;

          &:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 16px rgba($primary-red, 0.4);
          }
        }

        .btn-continue {
          flex: 1;
          border-color: $border-color;
          color: $text-secondary;
        }
      }
    }
  }
}

.slide-enter-active,
.slide-leave-active {
  transition: all $transition-normal;
}

.slide-enter-from,
.slide-leave-to {
  .cart-overlay {
    opacity: 0;
  }

  .cart-content {
    transform: translateX(100%);
  }
}

@media (max-width: 480px) {
  .cart-sidebar {
    .cart-content {
      width: 100%;
    }
  }
}
</style>
