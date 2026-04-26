<template>
  <div class="news-view">
    <div class="page-header">
      <div class="container">
        <h1>新闻动态</h1>
        <p>关注茅台最新资讯，了解行业动态</p>
      </div>
    </div>

    <div class="content-section">
      <div class="container">
        <div class="filter-section">
          <span class="filter-label">分类：</span>
          <el-radio-group v-model="selectedCategory" size="large">
            <el-radio-button 
              v-for="cat in newsCategories" 
              :key="cat.id" 
              :label="cat.id"
            >
              {{ cat.name }}
            </el-radio-button>
          </el-radio-group>
        </div>

        <div class="news-grid">
          <div 
            v-for="news in filteredNews" 
            :key="news.id" 
            class="news-card hover-lift"
            @click="goToDetail(news.id)"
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
                <span class="news-author">
                  <el-icon><User /></el-icon>
                  {{ news.author }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <el-empty v-if="filteredNews.length === 0" description="暂无相关新闻" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { newsList, newsCategories } from '@/data/news'

const router = useRouter()
const selectedCategory = ref('all')

const filteredNews = computed(() => {
  if (selectedCategory.value === 'all') {
    return newsList
  }
  return newsList.filter(n => n.category === selectedCategory.value)
})

function goToDetail(id) {
  router.push(`/news/${id}`)
}
</script>

<style lang="scss" scoped>
.news-view {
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
    display: flex;
    align-items: center;
    gap: 15px;
    background: $white;
    padding: 25px 30px;
    border-radius: $border-radius-lg;
    margin-bottom: 30px;
    box-shadow: $shadow-sm;

    .filter-label {
      font-weight: 600;
      color: $text-primary;
      white-space: nowrap;
    }
  }

  .news-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 30px;
  }

  .news-card {
    background: $white;
    border-radius: $border-radius-lg;
    overflow: hidden;
    cursor: pointer;
    transition: all $transition-normal;
    border: 1px solid $border-color;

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

      &:hover img {
        transform: scale(1.05);
      }

      .news-category {
        position: absolute;
        top: 15px;
        left: 15px;
        padding: 5px 15px;
        background: linear-gradient(135deg, $primary-red 0%, $primary-red-dark 100%);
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
        flex-wrap: wrap;
        gap: 15px;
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

@media (max-width: 1200px) {
  .news-view {
    .news-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }
}

@media (max-width: 992px) {
  .news-view {
    .filter-section {
      flex-wrap: wrap;
    }
  }
}

@media (max-width: 768px) {
  .news-view {
    .news-grid {
      grid-template-columns: 1fr;
    }
  }
}

@media (max-width: 576px) {
  .news-view {
    .page-header {
      padding: 50px 0;

      h1 {
        font-size: 28px;
      }

      p {
        font-size: 14px;
      }
    }
  }
}
</style>
