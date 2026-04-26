<template>
  <div class="home-view">
    <section class="hero-section">
      <el-carousel 
        :interval="5000" 
        height="100vh" 
        indicator-position="outside"
        :autoplay="true"
      >
        <el-carousel-item v-for="banner in bannerData" :key="banner.id">
          <div class="hero-slide" :style="{ backgroundImage: `url(${banner.image})` }">
            <div class="slide-content">
              <div class="slide-text">
                <h2 class="slide-title">{{ banner.title }}</h2>
                <h3 class="slide-subtitle">{{ banner.subtitle }}</h3>
                <p class="slide-desc">{{ banner.description }}</p>
                <el-button type="primary" size="large" class="btn-explore" @click="goToProducts">
                  探索产品
                  <el-icon><ArrowRight /></el-icon>
                </el-button>
              </div>
            </div>
          </div>
        </el-carousel-item>
      </el-carousel>
    </section>

    <section class="hot-products-section">
      <div class="container">
        <div class="section-title">
          <h2>热销产品</h2>
          <p class="subtitle">精选茅台系列明星产品，品质之选</p>
        </div>

        <div class="products-grid">
          <div 
            v-for="product in hotProducts" 
            :key="product.id" 
            class="product-card"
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

        <div class="view-more">
          <el-button type="primary" size="large" @click="goToProducts">
            查看全部产品
            <el-icon><ArrowRight /></el-icon>
          </el-button>
        </div>
      </div>
    </section>

    <section class="brand-preview-section ink-bg">
      <div class="container">
        <div class="section-title">
          <h2>品牌故事</h2>
          <p class="subtitle">千年传承，匠心酿造</p>
        </div>

        <div class="brand-preview">
          <div class="brand-image">
            <img 
              src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Traditional%20Chinese%20distillery%20Maotai%20town%20Chishui%20River%20ancient%20brewery%20ink%20wash%20painting%20style%20golden%20hours&image_size=landscape_16_9" 
              alt="茅台镇风光" 
            />
          </div>
          <div class="brand-content">
            <h3>传承千年酿造技艺</h3>
            <p>
              茅台酒的酿造历史可追溯至公元前135年的汉武帝时期，距今已有2100多年的历史。
              茅台镇独特的气候、土壤和水源，孕育了这独一无二的酱香美酒。
            </p>
            <p>
              茅台酒采用传统工艺，一年一个生产周期，九次蒸煮、八次发酵、七次取酒，
              每一瓶茅台酒都凝聚着数代酿酒人的匠心智慧。
            </p>
            <div class="brand-features">
              <div class="feature-item">
                <el-icon size="32"><Timer /></el-icon>
                <span>一年周期</span>
              </div>
              <div class="feature-item">
                <el-icon size="32"><Odometer /></el-icon>
                <span>九次蒸煮</span>
              </div>
              <div class="feature-item">
                <el-icon size="32"><Loading /></el-icon>
                <span>八次发酵</span>
              </div>
              <div class="feature-item">
                <el-icon size="32"><WineCup /></el-icon>
                <span>七次取酒</span>
              </div>
            </div>
            <el-button type="primary" size="large" @click="goToBrand">
              了解更多
              <el-icon><ArrowRight /></el-icon>
            </el-button>
          </div>
        </div>
      </div>
    </section>

    <section class="news-preview-section">
      <div class="container">
        <div class="section-title">
          <h2>新闻动态</h2>
          <p class="subtitle">关注茅台最新资讯</p>
        </div>

        <div class="news-grid">
          <div 
            v-for="news in latestNews" 
            :key="news.id" 
            class="news-card"
            @click="goToNewsDetail(news.id)"
          >
            <div class="news-image">
              <img :src="news.image" :alt="news.title" />
              <span class="news-category">{{ news.categoryName }}</span>
            </div>
            <div class="news-content">
              <h3 class="news-title">{{ news.title }}</h3>
              <p class="news-summary">{{ news.summary }}</p>
              <div class="news-meta">
                <span class="news-date">
                  <el-icon><Calendar /></el-icon>
                  {{ news.publishDate }}
                </span>
                <span class="news-views">
                  <el-icon><View /></el-icon>
                  {{ news.views }} 阅读
                </span>
              </div>
            </div>
          </div>
        </div>

        <div class="view-more">
          <el-button type="primary" size="large" @click="goToNews">
            查看更多新闻
            <el-icon><ArrowRight /></el-icon>
          </el-button>
        </div>
      </div>
    </section>

    <section class="cta-section">
      <div class="container">
        <div class="cta-content">
          <h2>寻找附近的茅台门店</h2>
          <p>全国超过100家官方授权门店，为您提供最优质的服务</p>
          <el-button type="primary" size="large" @click="goToStores">
            <el-icon><Location /></el-icon>
            查询门店
          </el-button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useFavoritesStore } from '@/stores/favorites'
import { useCompareStore } from '@/stores/compare'
import { useCartStore } from '@/stores/cart'
import { useProductDetailStore } from '@/stores/productDetail'
import { products } from '@/data/products'
import { newsList } from '@/data/news'
import { bannerData } from '@/data/brand'

const router = useRouter()
const favoritesStore = useFavoritesStore()
const compareStore = useCompareStore()
const cartStore = useCartStore()
const productDetailStore = useProductDetailStore()

const hotProducts = computed(() => {
  return products.filter(p => p.hot).slice(0, 4)
})

const latestNews = computed(() => {
  return newsList.slice(0, 3)
})

function goToProducts() {
  router.push('/products')
}

function goToBrand() {
  router.push('/brand')
}

function goToNews() {
  router.push('/news')
}

function goToNewsDetail(id) {
  router.push(`/news/${id}`)
}

function goToStores() {
  router.push('/stores')
}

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
</script>

<style lang="scss" scoped>
.home-view {
  .hero-section {
    :deep(.el-carousel__container) {
      height: 100vh !important;
    }

    :deep(.el-carousel__indicators) {
      bottom: 40px;

      .el-carousel__indicator {
        button {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: rgba($white, 0.4);

          &.is-active {
            background: $gold;
            transform: scale(1.2);
          }
        }
      }
    }

    :deep(.el-carousel__arrow) {
      width: 50px;
      height: 50px;
      background: rgba($ink-black, 0.3);
      border-radius: 50%;
      font-size: 24px;

      &:hover {
        background: rgba($primary-red, 0.6);
      }
    }

    .hero-slide {
      height: 100%;
      background-size: cover;
      background-position: center;
      position: relative;

      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(135deg, rgba($ink-black, 0.7) 0%, rgba($primary-red-dark, 0.5) 100%);
      }

      .slide-content {
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
        padding: 0 20px;
      }

      .slide-text {
        text-align: center;
        color: $white;
        max-width: 800px;
        animation: fadeInUp 0.8s ease;

        .slide-title {
          font-size: 64px;
          font-weight: 700;
          margin: 0 0 20px 0;
          text-shadow: 2px 4px 8px rgba(0, 0, 0, 0.3);
        }

        .slide-subtitle {
          font-size: 32px;
          margin: 0 0 20px 0;
          color: $gold;
          font-weight: 600;
        }

        .slide-desc {
          font-size: 18px;
          margin: 0 0 40px 0;
          opacity: 0.9;
          line-height: 1.8;
        }

        .btn-explore {
          background: linear-gradient(135deg, $gold 0%, $gold-dark 100%);
          border: none;
          color: $ink-black;
          font-size: 18px;
          font-weight: 600;
          padding: 15px 50px;
          border-radius: 50px;
          transition: all $transition-normal;

          &:hover {
            transform: translateY(-3px);
            box-shadow: 0 10px 30px rgba($gold, 0.4);
          }
        }
      }
    }
  }

  .hot-products-section {
    padding: 100px 0;
    background: $white;

    .products-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 30px;
      margin-bottom: 50px;
    }

    .product-card {
      background: $white;
      border-radius: $border-radius-lg;
      overflow: hidden;
      cursor: pointer;
      transition: all $transition-normal;
      border: 1px solid $border-color;
      position: relative;

      &:hover {
        transform: translateY(-10px);
        box-shadow: $shadow-lg;

        .product-image {
          .product-actions {
            opacity: 1;
            transform: translateY(0);
          }
        }
      }

      .product-image {
        height: 280px;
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

    .view-more {
      text-align: center;
    }
  }

  .brand-preview-section {
    padding: 100px 0;
    background: $light-gray;

    .brand-preview {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: center;
    }

    .brand-image {
      border-radius: $border-radius-lg;
      overflow: hidden;
      box-shadow: $shadow-lg;

      img {
        width: 100%;
        height: 500px;
        object-fit: cover;
      }
    }

    .brand-content {
      h3 {
        font-size: 32px;
        color: $text-primary;
        margin: 0 0 25px 0;
        position: relative;
        padding-bottom: 15px;

        &::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 60px;
          height: 3px;
          background: $gold;
        }
      }

      p {
        font-size: 16px;
        color: $text-secondary;
        line-height: 1.8;
        margin: 0 0 20px 0;
      }

      .brand-features {
        display: flex;
        gap: 30px;
        margin: 30px 0;

        .feature-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          padding: 20px;
          background: $white;
          border-radius: $border-radius-md;
          box-shadow: $shadow-sm;
          transition: all $transition-normal;

          &:hover {
            transform: translateY(-5px);
            box-shadow: $shadow-md;
          }

          .el-icon {
            color: $primary-red;
          }

          span {
            font-size: 14px;
            font-weight: 600;
            color: $text-primary;
          }
        }
      }
    }
  }

  .news-preview-section {
    padding: 100px 0;
    background: $white;

    .news-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 30px;
      margin-bottom: 50px;
    }

    .news-card {
      background: $white;
      border-radius: $border-radius-lg;
      overflow: hidden;
      cursor: pointer;
      transition: all $transition-normal;
      border: 1px solid $border-color;

      &:hover {
        transform: translateY(-8px);
        box-shadow: $shadow-lg;

        .news-image img {
          transform: scale(1.05);
        }
      }

      .news-image {
        height: 220px;
        position: relative;
        overflow: hidden;

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform $transition-slow;
        }

        .news-category {
          position: absolute;
          top: 15px;
          left: 15px;
          padding: 5px 15px;
          background: $primary-red;
          color: $white;
          font-size: 12px;
          font-weight: 600;
          border-radius: $border-radius-sm;
        }
      }

      .news-content {
        padding: 25px;

        .news-title {
          font-size: 18px;
          color: $text-primary;
          margin: 0 0 12px 0;
          line-height: 1.4;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          transition: color $transition-normal;

          &:hover {
            color: $primary-red;
          }
        }

        .news-summary {
          font-size: 14px;
          color: $text-secondary;
          line-height: 1.6;
          margin: 0 0 15px 0;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .news-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 15px;
          border-top: 1px solid $border-color;
          font-size: 13px;
          color: $text-light;

          span {
            display: flex;
            align-items: center;
            gap: 5px;
          }
        }
      }
    }
  }

  .cta-section {
    padding: 80px 0;
    background: linear-gradient(135deg, $primary-red 0%, $primary-red-dark 100%);
    position: relative;
    overflow: hidden;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'%3E%3Ccircle cx='100' cy='100' r='80' fill='none' stroke='%23D4AF37' stroke-width='1' opacity='0.15'/%3E%3Ccircle cx='100' cy='100' r='60' fill='none' stroke='%23D4AF37' stroke-width='1' opacity='0.2'/%3E%3Ccircle cx='100' cy='100' r='40' fill='none' stroke='%23D4AF37' stroke-width='1' opacity='0.25'/%3E%3C/svg%3E");
      background-size: 200px;
      opacity: 0.3;
    }

    .cta-content {
      position: relative;
      text-align: center;
      color: $white;

      h2 {
        font-size: 42px;
        margin: 0 0 15px 0;
        text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
      }

      p {
        font-size: 18px;
        margin: 0 0 30px 0;
        opacity: 0.9;
      }

      .el-button {
        background: $gold;
        border: none;
        color: $ink-black;
        font-size: 18px;
        font-weight: 600;
        padding: 15px 50px;
        border-radius: 50px;
        transition: all $transition-normal;

        &:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba($gold, 0.4);
        }
      }
    }
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 1200px) {
  .home-view {
    .hot-products-section {
      .products-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    .brand-preview-section {
      .brand-preview {
        grid-template-columns: 1fr;
      }

      .brand-image img {
        height: 400px;
      }
    }

    .news-preview-section {
      .news-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
  }
}

@media (max-width: 768px) {
  .home-view {
    .hero-section {
      .hero-slide {
        .slide-text {
          .slide-title {
            font-size: 36px;
          }

          .slide-subtitle {
            font-size: 22px;
          }

          .slide-desc {
            font-size: 14px;
          }
        }
      }
    }

    .hot-products-section {
      .products-grid {
        grid-template-columns: 1fr;
      }
    }

    .brand-preview-section {
      .brand-content {
        .brand-features {
          flex-wrap: wrap;
          gap: 15px;

          .feature-item {
            flex: 1;
            min-width: calc(50% - 10px);
          }
        }
      }
    }

    .news-preview-section {
      .news-grid {
        grid-template-columns: 1fr;
      }
    }

    .cta-section {
      .cta-content {
        h2 {
          font-size: 28px;
        }

        p {
          font-size: 16px;
        }
      }
    }
  }
}
</style>
