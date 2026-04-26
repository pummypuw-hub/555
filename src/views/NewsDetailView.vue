<template>
  <div class="news-detail-view">
    <div class="page-header">
      <div class="container">
        <h1>新闻详情</h1>
        <p>了解茅台最新动态</p>
      </div>
    </div>

    <div class="content-section">
      <div class="container">
        <div v-if="news" class="news-detail">
          <div class="news-breadcrumb">
            <el-breadcrumb separator="/">
              <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
              <el-breadcrumb-item :to="{ path: '/news' }">新闻动态</el-breadcrumb-item>
              <el-breadcrumb-item>{{ news.title }}</el-breadcrumb-item>
            </el-breadcrumb>
          </div>

          <article class="news-article">
            <header class="article-header">
              <h1 class="article-title">{{ news.title }}</h1>
              <div class="article-meta">
                <span class="meta-item">
                  <el-icon><Calendar /></el-icon>
                  {{ news.publishDate }}
                </span>
                <span class="meta-item">
                  <el-icon><User /></el-icon>
                  {{ news.author }}
                </span>
                <span class="meta-item">
                  <el-icon><View /></el-icon>
                  {{ news.views }} 阅读
                </span>
                <el-tag type="danger" size="large">{{ news.categoryName }}</el-tag>
              </div>
            </header>

            <div class="article-image">
              <img :src="news.image" :alt="news.title" />
            </div>

            <div class="article-content">
              <p v-for="(paragraph, index) in contentParagraphs" :key="index" class="content-paragraph">
                {{ paragraph }}
              </p>
            </div>

            <footer class="article-footer">
              <div class="article-tags">
                <span>相关标签：</span>
                <el-tag v-for="tag in ['茅台酒', '企业动态', '行业新闻']" :key="tag" size="small" effect="plain">
                  {{ tag }}
                </el-tag>
              </div>
              <div class="article-share">
                <span>分享到：</span>
                <el-icon class="share-icon" size="20"><ChatDotRound /></el-icon>
                <el-icon class="share-icon" size="20"><Share /></el-icon>
                <el-icon class="share-icon" size="20"><VideoCamera /></el-icon>
              </div>
            </footer>
          </article>

          <div class="related-news">
            <h3>相关推荐</h3>
            <div class="related-list">
              <div 
                v-for="item in relatedNews" 
                :key="item.id" 
                class="related-item"
                @click="goToDetail(item.id)"
              >
                <div class="related-image">
                  <img :src="item.image" :alt="item.title" />
                </div>
                <div class="related-info">
                  <h4>{{ item.title }}</h4>
                  <span>{{ item.publishDate }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <el-empty v-else description="新闻不存在" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { newsList } from '@/data/news'

const route = useRoute()
const router = useRouter()

const newsId = computed(() => route.params.id)

const news = computed(() => {
  return newsList.find(n => String(n.id) === String(newsId.value))
})

const contentParagraphs = computed(() => {
  if (!news.value) return []
  return news.value.content.split('\n\n').filter(p => p.trim())
})

const relatedNews = computed(() => {
  if (!news.value) return []
  return newsList
    .filter(n => n.id !== news.value.id && n.category === news.value.category)
    .slice(0, 3)
})

function goToDetail(id) {
  router.push(`/news/${id}`)
}
</script>

<style lang="scss" scoped>
.news-detail-view {
  .page-header {
    background: linear-gradient(135deg, $primary-red 0%, $primary-red-dark 100%);
    padding: 80px 0;
    text-align: center;
    position: relative;
    overflow: hidden;

    .container {
      position: relative;
    }

    h1 {
      font-size: 42px;
      color: $white;
      margin: 0 0 15px 0;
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

  .news-detail {
    max-width: 900px;
    margin: 0 auto;
  }

  .news-breadcrumb {
    margin-bottom: 30px;
  }

  .news-article {
    background: $white;
    border-radius: $border-radius-lg;
    overflow: hidden;
    box-shadow: $shadow-sm;
  }

  .article-header {
    padding: 40px 50px 0;

    .article-title {
      font-size: 28px;
      color: $text-primary;
      margin: 0 0 20px 0;
      line-height: 1.4;
    }

    .article-meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 20px;
      padding-bottom: 25px;
      border-bottom: 1px solid $border-color;

      .meta-item {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 14px;
        color: $text-secondary;
      }
    }
  }

  .article-image {
    padding: 0 50px;
    margin-top: 30px;

    img {
      width: 100%;
      height: 400px;
      object-fit: cover;
      border-radius: $border-radius-md;
    }
  }

  .article-content {
    padding: 40px 50px;

    .content-paragraph {
      font-size: 16px;
      color: $text-secondary;
      line-height: 2;
      margin: 0 0 20px 0;
      text-indent: 2em;

      &:last-child {
        margin-bottom: 0;
      }
    }
  }

  .article-footer {
    padding: 30px 50px 40px;
    border-top: 1px solid $border-color;
    background: $light-gray;

    .article-tags,
    .article-share {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 15px;

      &:last-child {
        margin-bottom: 0;
      }

      span {
        font-weight: 600;
        color: $text-primary;
      }

      .share-icon {
        color: $text-secondary;
        cursor: pointer;
        transition: color $transition-normal;

        &:hover {
          color: $primary-red;
        }
      }
    }
  }

  .related-news {
    margin-top: 40px;
    background: $white;
    border-radius: $border-radius-lg;
    padding: 30px;
    box-shadow: $shadow-sm;

    h3 {
      font-size: 20px;
      color: $text-primary;
      margin: 0 0 20px 0;
      padding-bottom: 15px;
      border-bottom: 2px solid $gold;
      display: inline-block;
    }

    .related-list {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
    }

    .related-item {
      display: flex;
      gap: 12px;
      cursor: pointer;
      transition: all $transition-normal;
      padding: 10px;
      border-radius: $border-radius-sm;

      &:hover {
        background: $light-gray;

        .related-info h4 {
          color: $primary-red;
        }
      }

      .related-image {
        width: 80px;
        height: 60px;
        flex-shrink: 0;
        border-radius: $border-radius-sm;
        overflow: hidden;

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }

      .related-info {
        flex: 1;
        min-width: 0;

        h4 {
          font-size: 14px;
          color: $text-primary;
          margin: 0 0 5px 0;
          line-height: 1.4;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          transition: color $transition-normal;
        }

        span {
          font-size: 12px;
          color: $text-light;
        }
      }
    }
  }
}

@media (max-width: 992px) {
  .news-detail-view {
    .article-header,
    .article-image,
    .article-content,
    .article-footer {
      padding-left: 30px;
      padding-right: 30px;
    }

    .related-news {
      .related-list {
        grid-template-columns: 1fr;
      }
    }
  }
}

@media (max-width: 576px) {
  .news-detail-view {
    .page-header {
      padding: 50px 0;

      h1 {
        font-size: 28px;
      }

      p {
        font-size: 14px;
      }
    }

    .article-header {
      .article-title {
        font-size: 22px;
      }
    }

    .article-image img {
      height: 250px;
    }
  }
}
</style>
