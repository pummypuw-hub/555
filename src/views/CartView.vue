<template>
  <div class="cart-view">
    <div class="page-header">
      <div class="container">
        <h1>我的购物车</h1>
        <p>共 {{ cartStore.totalItems }} 件商品</p>
      </div>
    </div>

    <div class="content-section">
      <div class="container">
        <template v-if="cartStore.items.length > 0">
          <div class="cart-content">
            <div class="cart-list">
              <div class="cart-header">
                <el-checkbox v-model="allSelected" @change="handleSelectAll">全选</el-checkbox>
                <span class="header-info">商品信息</span>
                <span class="header-price">单价</span>
                <span class="header-quantity">数量</span>
                <span class="header-subtotal">小计</span>
                <span class="header-action">操作</span>
              </div>

              <div 
                v-for="item in cartStore.items" 
                :key="item.id" 
                class="cart-item"
              >
                <div class="item-check">
                  <el-checkbox v-model="item.selected" @change="updateSelected" />
                </div>
                <div class="item-image">
                  <img :src="item.image" :alt="item.name" @click="viewProduct(item.id)" />
                </div>
                <div class="item-info">
                  <h4 class="item-name" @click="viewProduct(item.id)">{{ item.name }}</h4>
                  <p class="item-spec">{{ item.specification }}</p>
                </div>
                <div class="item-price">
                  ¥{{ item.price }}
                </div>
                <div class="item-quantity">
                  <el-input-number 
                    v-model="item.quantity" 
                    :min="1" 
                    size="small"
                    @change="updateQuantity(item)"
                  />
                </div>
                <div class="item-subtotal">
                  ¥{{ (item.price * item.quantity).toFixed(2) }}
                </div>
                <div class="item-action">
                  <el-button type="danger" text @click="removeItem(item.id)">
                    <el-icon><Delete /></el-icon>
                    删除
                  </el-button>
                </div>
              </div>
            </div>

            <div class="cart-sidebar">
              <div class="summary-card">
                <h3>订单汇总</h3>
                <div class="summary-row">
                  <span>商品数量：</span>
                  <span>{{ cartStore.totalItems }} 件</span>
                </div>
                <div class="summary-row">
                  <span>商品金额：</span>
                  <span>¥{{ cartStore.totalPrice.toFixed(2) }}</span>
                </div>
                <div class="summary-row">
                  <span>运费：</span>
                  <span class="free">免运费</span>
                </div>
                <div class="summary-row total">
                  <span>应付金额：</span>
                  <span class="total-price">¥{{ cartStore.totalPrice.toFixed(2) }}</span>
                </div>
                <el-button type="primary" size="large" class="btn-checkout" @click="handleCheckout">
                  去结算
                </el-button>
                <el-button type="default" size="large" class="btn-continue" @click="goToProducts">
                  继续购物
                </el-button>
              </div>

              <div class="recommend-card">
                <h4>为您推荐</h4>
                <div class="recommend-list">
                  <div 
                    v-for="product in recommendProducts" 
                    :key="product.id" 
                    class="recommend-item"
                    @click="viewProduct(product.id)"
                  >
                    <div class="recommend-image">
                      <img :src="product.image" :alt="product.name" />
                    </div>
                    <div class="recommend-info">
                      <h5>{{ product.name }}</h5>
                      <span class="recommend-price">¥{{ product.price }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </template>

        <template v-else>
          <div class="empty-cart">
            <el-icon size="120"><ShoppingCart /></el-icon>
            <h2>购物车是空的</h2>
            <p>快去挑选您喜欢的商品吧</p>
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
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useCartStore } from '@/stores/cart'
import { useProductDetailStore } from '@/stores/productDetail'
import { products } from '@/data/products'

const router = useRouter()
const cartStore = useCartStore()
const productDetailStore = useProductDetailStore()

const allSelected = ref(false)

const selectedItems = computed(() => {
  return cartStore.items.filter(item => item.selected)
})

const recommendProducts = computed(() => {
  const cartIds = cartStore.items.map(item => item.id)
  return products.filter(p => !cartIds.includes(p.id)).slice(0, 3)
})

watch(() => cartStore.items, () => {
  if (cartStore.items.length > 0) {
    allSelected.value = cartStore.items.every(item => item.selected)
  } else {
    allSelected.value = false
  }
}, { deep: true })

function handleSelectAll(checked) {
  cartStore.items.forEach(item => {
    item.selected = checked
  })
}

function updateSelected() {
  allSelected.value = cartStore.items.length > 0 && cartStore.items.every(item => item.selected)
}

function updateQuantity(item) {
  cartStore.updateQuantity(item.id, item.quantity)
}

function removeItem(itemId) {
  ElMessageBox.confirm('确定要删除该商品吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    cartStore.removeFromCart(itemId)
    ElMessage.success({
      message: '已从购物车移除',
      duration: 2000
    })
  }).catch(() => {})
}

function viewProduct(productId) {
  const product = products.find(p => p.id === productId)
  if (product) {
    productDetailStore.openDetail(product)
  }
}

function handleCheckout() {
  if (cartStore.items.length === 0) {
    ElMessage.warning({
      message: '购物车是空的',
      duration: 2000
    })
    return
  }

  const selectedCount = selectedItems.value.length
  if (selectedCount === 0) {
    ElMessage.warning({
      message: '请选择要结算的商品',
      duration: 2000
    })
    return
  }

  ElMessage.success({
    message: `已选择 ${selectedCount} 件商品，即将跳转结算页面`,
    duration: 2000
  })
}

function goToProducts() {
  router.push('/products')
}
</script>

<style lang="scss" scoped>
.cart-view {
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

  .cart-content {
    display: grid;
    grid-template-columns: 1fr 350px;
    gap: 30px;
  }

  .cart-list {
    background: $white;
    border-radius: $border-radius-lg;
    overflow: hidden;
    box-shadow: $shadow-sm;

    .cart-header {
      display: grid;
      grid-template-columns: 50px 100px 1fr 100px 140px 120px 80px;
      gap: 10px;
      padding: 20px;
      background: $light-gray;
      font-size: 14px;
      font-weight: 600;
      color: $text-secondary;
      text-align: center;

      .header-info {
        text-align: left;
      }
    }

    .cart-item {
      display: grid;
      grid-template-columns: 50px 100px 1fr 100px 140px 120px 80px;
      gap: 10px;
      padding: 20px;
      align-items: center;
      text-align: center;
      border-bottom: 1px solid $border-color;
      transition: background $transition-normal;

      &:last-child {
        border-bottom: none;
      }

      &:hover {
        background: $light-gray;
      }

      .item-check {
        display: flex;
        justify-content: center;
      }

      .item-image {
        width: 80px;
        height: 80px;
        background: $light-gray;
        border-radius: $border-radius-sm;
        overflow: hidden;
        cursor: pointer;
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
        text-align: left;

        .item-name {
          font-size: 14px;
          color: $text-primary;
          margin: 0 0 5px 0;
          cursor: pointer;
          transition: color $transition-normal;
          line-height: 1.4;

          &:hover {
            color: $primary-red;
          }
        }

        .item-spec {
          font-size: 12px;
          color: $text-light;
          margin: 0;
        }
      }

      .item-price,
      .item-subtotal {
        font-weight: 600;
        color: $primary-red;
        font-size: 16px;
      }

      .item-action {
        .el-button {
          padding: 0;
        }
      }
    }
  }

  .cart-sidebar {
    .summary-card {
      background: $white;
      border-radius: $border-radius-lg;
      padding: 25px;
      box-shadow: $shadow-sm;
      margin-bottom: 20px;

      h3 {
        font-size: 18px;
        color: $text-primary;
        margin: 0 0 20px 0;
        padding-bottom: 15px;
        border-bottom: 1px solid $border-color;
      }

      .summary-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 15px;
        font-size: 14px;
        color: $text-secondary;

        &.total {
          margin-top: 20px;
          padding-top: 20px;
          border-top: 1px solid $border-color;
          font-size: 16px;
          font-weight: 600;
          color: $text-primary;

          .total-price {
            font-size: 24px;
            color: $primary-red;
          }
        }

        .free {
          color: #67c23a;
        }
      }

      .btn-checkout {
        width: 100%;
        margin-bottom: 12px;
        background: linear-gradient(135deg, $primary-red 0%, $primary-red-dark 100%);
        border: none;
        font-weight: 600;

        &:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba($primary-red, 0.4);
        }
      }

      .btn-continue {
        width: 100%;
      }
    }

    .recommend-card {
      background: $white;
      border-radius: $border-radius-lg;
      padding: 25px;
      box-shadow: $shadow-sm;

      h4 {
        font-size: 16px;
        color: $text-primary;
        margin: 0 0 15px 0;
      }

      .recommend-item {
        display: flex;
        gap: 12px;
        padding: 12px 0;
        border-bottom: 1px solid $border-color;
        cursor: pointer;
        transition: background $transition-normal;

        &:last-child {
          border-bottom: none;
        }

        &:hover {
          background: $light-gray;
          margin: 0 -25px;
          padding-left: 25px;
          padding-right: 25px;
        }

        .recommend-image {
          width: 60px;
          height: 60px;
          background: $light-gray;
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

        .recommend-info {
          flex: 1;
          min-width: 0;

          h5 {
            font-size: 13px;
            color: $text-primary;
            margin: 0 0 8px 0;
            line-height: 1.4;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }

          .recommend-price {
            font-size: 14px;
            font-weight: 600;
            color: $primary-red;
          }
        }
      }
    }
  }

  .empty-cart {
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
  .cart-view {
    .cart-content {
      grid-template-columns: 1fr;
    }

    .cart-sidebar {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 20px;

      .summary-card,
      .recommend-card {
        margin-bottom: 0;
      }
    }
  }
}

@media (max-width: 992px) {
  .cart-view {
    .cart-list {
      .cart-header {
        grid-template-columns: 50px 80px 1fr 80px 100px 100px 60px;
        font-size: 12px;
      }

      .cart-item {
        grid-template-columns: 50px 80px 1fr 80px 100px 100px 60px;
      }
    }
  }
}

@media (max-width: 768px) {
  .cart-view {
    .page-header {
      padding: 50px 0;

      h1 {
        font-size: 28px;
      }

      p {
        font-size: 14px;
      }
    }

    .cart-sidebar {
      grid-template-columns: 1fr;
    }

    .cart-list {
      overflow-x: auto;

      .cart-header,
      .cart-item {
        min-width: 700px;
      }
    }
  }
}
</style>
