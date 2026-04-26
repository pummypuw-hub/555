<template>
  <div class="compare-view">
    <div class="page-header">
      <div class="container">
        <h1>产品对比</h1>
        <p>已选择 {{ compareStore.totalItems }} / {{ compareStore.maxCompare }} 个产品</p>
      </div>
    </div>

    <div class="content-section">
      <div class="container">
        <template v-if="compareStore.items.length > 0">
          <div class="compare-toolbar">
            <span>最多可对比 {{ compareStore.maxCompare }} 个产品</span>
            <div class="toolbar-actions">
              <el-button type="primary" size="large" @click="goToProducts">
                <el-icon><Plus /></el-icon>
                添加产品
              </el-button>
              <el-button type="danger" text @click="clearCompare">
                <el-icon><Delete /></el-icon>
                清空对比
              </el-button>
            </div>
          </div>

          <div class="compare-table-container">
            <div class="compare-table">
              <div class="compare-row header-row">
                <div class="compare-cell compare-label">
                  <span>产品信息</span>
                </div>
                <div 
                  v-for="item in compareStore.items" 
                  :key="item.id"
                  class="compare-cell compare-cell-product"
                >
                  <div class="product-header">
                    <div class="product-image">
                      <img :src="item.image" :alt="item.name" />
                    </div>
                    <div class="product-actions">
                      <el-button type="danger" text size="small" @click="removeFromCompare(item.id)">
                        <el-icon><Close /></el-icon>
                        移除
                      </el-button>
                    </div>
                  </div>
                </div>
              </div>

              <div class="compare-row">
                <div class="compare-cell compare-cell-label">产品名称</div>
                <div 
                  v-for="item in compareStore.items" 
                  :key="item.id"
                  class="compare-cell"
                >
                  <div class="product-name">{{ item.name }}</div>
                </div>
              </div>

              <div class="compare-row">
                <div class="compare-cell compare-cell-label">产品分类</div>
                <div 
                  v-for="item in compareStore.items" 
                  :key="item.id"
                  class="compare-cell"
                >
                  <el-tag type="danger" size="large">{{ item.category }}</el-tag>
                </div>
              </div>

              <div class="compare-row">
                <div class="compare-cell compare-cell-label">价格</div>
                <div 
                  v-for="item in compareStore.items" 
                  :key="item.id"
                  class="compare-cell"
                >
                  <div class="product-price">¥{{ item.price }}</div>
                </div>
              </div>

              <template v-for="(spec, index) in uniqueSpecifications" :key="index">
                <div class="compare-row">
                  <div class="compare-cell compare-cell-label">{{ spec }}</div>
                  <div 
                    v-for="item in compareStore.items" 
                    :key="item.id"
                    class="compare-cell"
                  >
                    <div class="spec-value">{{ item.specifications?.[spec] || '-' }}</div>
                  </div>
                </div>
              </template>

              <div class="compare-row action-row">
                <div class="compare-cell compare-cell-label">操作</div>
                <div 
                  v-for="item in compareStore.items" 
                  :key="item.id"
                  class="compare-cell"
                >
                  <el-button type="primary" size="small" @click="addToCart(item)">
                    <el-icon><ShoppingCart /></el-icon>
                    加入购物车
                  </el-button>
                  <el-button size="small" @click="viewProduct(item.id)">
                    <el-icon><View /></el-icon>
                    查看详情
                  </el-button>
                </div>
              </div>
            </div>
          </div>
        </template>

        <template v-else>
          <div class="empty-compare">
            <el-icon size="120"><Rank /></el-icon>
            <h2>对比列表是空的</h2>
            <p>请选择产品进行对比</p>
            <el-button type="primary" size="large" @click="goToProducts">
              去选择产品
            </el-button>
          </div>
        </template>

        <div v-if="compareStore.items.length > 0" class="recommend-section">
          <h3>更多产品推荐</h3>
          <div class="recommend-grid">
            <div 
              v-for="product in recommendProducts" 
              :key="product.id"
              class="recommend-card hover-lift"
              @click="viewProduct(product.id)"
            >
              <div class="recommend-image">
                <img :src="product.image" :alt="product.name" />
              </div>
              <div class="recommend-info">
                <h4>{{ product.name }}</h4>
                <div class="recommend-price">¥{{ product.price }}</div>
                <el-button 
                  type="primary" 
                  size="small"
                  @click.stop="addCompare(product)"
                  :disabled="compareStore.isInCompare(product.id)"
                >
                  {{ compareStore.isInCompare(product.id) ? '已添加' : '添加对比' }}
                </el-button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useCompareStore } from '@/stores/compare'
import { useCartStore } from '@/stores/cart'
import { useProductDetailStore } from '@/stores/productDetail'
import { products } from '@/data/products'

const router = useRouter()
const compareStore = useCompareStore()
const cartStore = useCartStore()
const productDetailStore = useProductDetailStore()

const uniqueSpecifications = computed(() => {
  const allSpecs = new Set()
  compareStore.items.forEach(item => {
    if (item.specifications) {
      Object.keys(item.specifications).forEach(key => allSpecs.add(key))
    }
  })
  return Array.from(allSpecs)
})

const recommendProducts = computed(() => {
  const compareIds = compareStore.items.map(item => item.id)
  return products.filter(p => !compareIds.includes(p.id)).slice(0, 4)
})

function goToProducts() {
  router.push('/products')
}

function clearCompare() {
  ElMessageBox.confirm('确定要清空对比列表吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    compareStore.clearCompare()
    ElMessage.success({
      message: '已清空对比列表',
      duration: 2000
    })
  }).catch(() => {})
}

function removeFromCompare(productId) {
  compareStore.removeFromCompare(productId)
  ElMessage.success({
    message: '已从对比列表移除',
    duration: 2000
  })
}

function addCompare(product) {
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

function addToCart(item) {
  const product = products.find(p => p.id === item.id)
  if (product) {
    cartStore.addToCart(product, 1)
    ElMessage.success({
      message: '已加入购物车',
      duration: 2000
    })
  }
}

function viewProduct(productId) {
  const product = products.find(p => p.id === productId)
  if (product) {
    productDetailStore.openDetail(product)
  }
}
</script>

<style lang="scss" scoped>
.compare-view {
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

  .compare-toolbar {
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

    .toolbar-actions {
      display: flex;
      gap: 15px;
    }
  }

  .compare-table-container {
    background: $white;
    border-radius: $border-radius-lg;
    overflow: hidden;
    box-shadow: $shadow-sm;
    overflow-x: auto;
  }

  .compare-table {
    min-width: 800px;
  }

  .compare-row {
    display: grid;
    grid-template-columns: 150px repeat(var(--compare-count, 1), 1fr);
    border-bottom: 1px solid $border-color;

    &.header-row {
      background: linear-gradient(135deg, $primary-red 0%, $primary-red-dark 100%);

      .compare-cell {
        color: $white;
        padding: 20px;
        text-align: center;
        font-weight: 600;
      }

      .compare-cell-label {
        color: $white;
      }
    }

    &.action-row {
      background: $light-gray;
    }

    &:last-child {
      border-bottom: none;
    }
  }

  .compare-cell {
    padding: 20px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    border-right: 1px solid $border-color;

    &:last-child {
      border-right: none;
    }

    &.compare-cell-label {
      background: $light-gray;
      font-weight: 600;
      color: $text-primary;
      font-size: 14px;
    }

    .product-header {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 15px;

      .product-image {
        width: 120px;
        height: 120px;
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
        }
      }
    }

    .product-name {
      font-size: 14px;
      color: $text-primary;
      font-weight: 500;
      line-height: 1.5;
    }

    .product-price {
      font-size: 24px;
      font-weight: 700;
      color: $primary-red;
    }

    .spec-value {
      font-size: 14px;
      color: $text-secondary;
    }

    .el-button {
      margin-bottom: 8px;

      &:last-child {
        margin-bottom: 0;
      }
    }
  }

  .empty-compare {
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

  .recommend-section {
    margin-top: 50px;

    h3 {
      font-size: 20px;
      color: $text-primary;
      margin: 0 0 25px 0;
      padding-bottom: 15px;
      border-bottom: 2px solid $gold;
      display: inline-block;
    }

    .recommend-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 25px;
    }

    .recommend-card {
      background: $white;
      border-radius: $border-radius-lg;
      overflow: hidden;
      cursor: pointer;
      border: 1px solid $border-color;

      .recommend-image {
        height: 180px;
        background: $light-gray;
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
      }

      .recommend-info {
        padding: 20px;
        text-align: center;

        h4 {
          font-size: 14px;
          color: $text-primary;
          margin: 0 0 10px 0;
          line-height: 1.5;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .recommend-price {
          font-size: 20px;
          font-weight: 700;
          color: $primary-red;
          margin-bottom: 15px;
        }

        .el-button {
          width: 100%;

          &:not(:disabled) {
            background: linear-gradient(135deg, $primary-red 0%, $primary-red-dark 100%);
            border: none;
          }
        }
      }
    }
  }
}

@media (max-width: 1200px) {
  .compare-view {
    .recommend-section {
      .recommend-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
  }
}

@media (max-width: 768px) {
  .compare-view {
    .page-header {
      padding: 50px 0;

      h1 {
        font-size: 28px;
      }

      p {
        font-size: 14px;
      }
    }

    .compare-toolbar {
      flex-direction: column;
      gap: 15px;
      align-items: stretch;

      .toolbar-actions {
        justify-content: center;
      }
    }

    .recommend-section {
      .recommend-grid {
        grid-template-columns: 1fr;
      }
    }
  }
}
</style>
