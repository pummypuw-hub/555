<template>
  <div class="brand-view">
    <div class="page-header">
      <div class="container">
        <h1>品牌故事</h1>
        <p>千年传承，匠心酿造，品味酱香传奇</p>
      </div>
    </div>

    <section class="intro-section">
      <div class="container">
        <div class="intro-content">
          <div class="intro-text">
            <h2>{{ brandStory.title }}</h2>
            <p>{{ brandStory.intro }}</p>
          </div>
          <div class="intro-image">
            <img 
              src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Maotai%20town%20landscape%20Chishui%20River%20traditional%20Chinese%20distillery%20ink%20wash%20painting%20style%20golden%20hour%20sunset&image_size=landscape_16_9" 
              alt="茅台镇风光" 
            />
          </div>
        </div>
      </div>
    </section>

    <section class="timeline-section">
      <div class="container">
        <div class="section-title">
          <h2>发展历程</h2>
          <p class="subtitle">穿越千年时光，见证茅台传奇</p>
        </div>

        <div class="timeline">
          <div 
            v-for="(item, index) in brandStory.history" 
            :key="index"
            class="timeline-item"
            :class="{ 'timeline-item--reverse': index % 2 === 1 }"
          >
            <div class="timeline-content">
              <div class="timeline-card">
                <div class="timeline-year">{{ item.year }}</div>
                <h3>{{ item.title }}</h3>
                <p>{{ item.content }}</p>
              </div>
            </div>
            <div class="timeline-dot">
              <div class="dot-inner"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="process-section ink-bg">
      <div class="container">
        <div class="section-title">
          <h2>酿造工艺</h2>
          <p class="subtitle">一年一个周期，九次蒸煮，八次发酵，七次取酒</p>
        </div>

        <div class="process-grid">
          <div 
            v-for="step in brewingProcess" 
            :key="step.step"
            class="process-card hover-lift"
          >
            <div class="process-number">{{ String(step.step).padStart(2, '0') }}</div>
            <div class="process-icon">
              <component :is="step.icon" size="40" />
            </div>
            <h3>{{ step.title }}</h3>
            <p>{{ step.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="honors-section">
      <div class="container">
        <div class="section-title">
          <h2>企业荣誉</h2>
          <p class="subtitle">品质铸就荣耀，匠心成就辉煌</p>
        </div>

        <div class="honors-grid">
          <div 
            v-for="(honor, index) in honors" 
            :key="index"
            class="honor-card hover-lift"
          >
            <div class="honor-badge">
              <el-icon size="32"><Trophy /></el-icon>
            </div>
            <div class="honor-year">{{ honor.year }}</div>
            <h3>{{ honor.title }}</h3>
            <p>{{ honor.description }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { brandStory, brewingProcess, honors } from '@/data/brand'
</script>

<style lang="scss" scoped>
.brand-view {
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

  .intro-section {
    padding: 80px 0;
    background: $white;

    .intro-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: center;
    }

    .intro-text {
      h2 {
        font-size: 36px;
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
        font-size: 18px;
        color: $text-secondary;
        line-height: 1.8;
        margin: 0;
      }
    }

    .intro-image {
      border-radius: $border-radius-lg;
      overflow: hidden;
      box-shadow: $shadow-lg;

      img {
        width: 100%;
        height: 400px;
        object-fit: cover;
      }
    }
  }

  .timeline-section {
    padding: 80px 0;
    background: $light-gray;

    .timeline {
      position: relative;
      max-width: 900px;
      margin: 0 auto;

      &::before {
        content: '';
        position: absolute;
        left: 50%;
        top: 0;
        bottom: 0;
        width: 2px;
        background: linear-gradient(180deg, $primary-red, $gold);
        transform: translateX(-50%);
      }

      .timeline-item {
        display: flex;
        justify-content: flex-end;
        padding-right: 50%;
        position: relative;
        margin-bottom: 50px;

        &:last-child {
          margin-bottom: 0;
        }

        &.timeline-item--reverse {
          justify-content: flex-start;
          padding-right: 0;
          padding-left: 50%;
        }

        .timeline-content {
          width: calc(100% - 50px);
          max-width: 400px;
        }

        .timeline-card {
          background: $white;
          padding: 25px;
          border-radius: $border-radius-md;
          box-shadow: $shadow-md;
          transition: all $transition-normal;
          position: relative;

          &:hover {
            transform: translateY(-5px);
            box-shadow: $shadow-lg;
          }

          .timeline-year {
            display: inline-block;
            padding: 4px 16px;
            background: linear-gradient(135deg, $primary-red 0%, $primary-red-dark 100%);
            color: $white;
            font-size: 14px;
            font-weight: 600;
            border-radius: $border-radius-sm;
            margin-bottom: 12px;
          }

          h3 {
            font-size: 20px;
            color: $text-primary;
            margin: 0 0 12px 0;
          }

          p {
            font-size: 14px;
            color: $text-secondary;
            line-height: 1.7;
            margin: 0;
          }
        }

        .timeline-dot {
          position: absolute;
          left: 50%;
          top: 30px;
          width: 24px;
          height: 24px;
          background: $white;
          border: 3px solid $primary-red;
          border-radius: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          justify-content: center;

          .dot-inner {
            width: 8px;
            height: 8px;
            background: $gold;
            border-radius: 50%;
            transition: all $transition-normal;
          }
        }

        &:hover .timeline-dot {
          .dot-inner {
            transform: scale(1.5);
            background: $primary-red;
          }
        }
      }
    }
  }

  .process-section {
    padding: 80px 0;
    background: $light-gray;

    .process-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 30px;
    }

    .process-card {
      background: $white;
      padding: 30px;
      border-radius: $border-radius-lg;
      text-align: center;
      position: relative;
      overflow: hidden;
      border: 1px solid $border-color;

      .process-number {
        position: absolute;
        top: 10px;
        right: 15px;
        font-size: 48px;
        font-weight: 700;
        color: rgba($primary-red, 0.1);
        line-height: 1;
      }

      .process-icon {
        width: 80px;
        height: 80px;
        margin: 0 auto 20px;
        background: linear-gradient(135deg, rgba($primary-red, 0.1) 0%, rgba($gold, 0.1) 100%);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: $primary-red;
        transition: all $transition-normal;
      }

      &:hover .process-icon {
        background: linear-gradient(135deg, $primary-red 0%, $primary-red-dark 100%);
        color: $white;
        transform: scale(1.1);
      }

      h3 {
        font-size: 18px;
        color: $text-primary;
        margin: 0 0 12px 0;
      }

      p {
        font-size: 14px;
        color: $text-secondary;
        line-height: 1.6;
        margin: 0;
      }
    }
  }

  .honors-section {
    padding: 80px 0;
    background: $white;

    .honors-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 25px;
    }

    .honor-card {
      background: $white;
      padding: 30px;
      border-radius: $border-radius-lg;
      text-align: center;
      border: 1px solid $border-color;
      position: relative;
      overflow: hidden;

      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 4px;
        background: linear-gradient(90deg, $primary-red, $gold);
      }

      .honor-badge {
        width: 70px;
        height: 70px;
        margin: 0 auto 15px;
        background: linear-gradient(135deg, rgba($gold, 0.1) 0%, rgba($primary-red, 0.1) 100%);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: $gold;
        transition: all $transition-normal;
      }

      &:hover .honor-badge {
        background: linear-gradient(135deg, $gold 0%, $gold-dark 100%);
        color: $white;
        transform: scale(1.1);
      }

      .honor-year {
        display: inline-block;
        padding: 2px 12px;
        background: rgba($primary-red, 0.1);
        color: $primary-red;
        font-size: 12px;
        font-weight: 600;
        border-radius: $border-radius-sm;
        margin-bottom: 12px;
      }

      h3 {
        font-size: 16px;
        color: $text-primary;
        margin: 0 0 10px 0;
        line-height: 1.4;
      }

      p {
        font-size: 13px;
        color: $text-secondary;
        line-height: 1.6;
        margin: 0;
      }
    }
  }
}

@media (max-width: 1200px) {
  .brand-view {
    .process-section {
      .process-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    .honors-section {
      .honors-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
  }
}

@media (max-width: 992px) {
  .brand-view {
    .intro-section {
      .intro-content {
        grid-template-columns: 1fr;
        gap: 40px;
      }

      .intro-image img {
        height: 300px;
      }
    }

    .timeline-section {
      .timeline {
        &::before {
          left: 20px;
        }

        .timeline-item,
        .timeline-item.timeline-item--reverse {
          justify-content: flex-start;
          padding-right: 0;
          padding-left: 50px;
        }

        .timeline-content {
          width: 100%;
          max-width: none;
        }

        .timeline-dot {
          left: 20px;
        }
      }
    }
  }
}

@media (max-width: 576px) {
  .brand-view {
    .page-header {
      padding: 50px 0;

      h1 {
        font-size: 28px;
      }

      p {
        font-size: 14px;
      }
    }

    .process-section {
      .process-grid {
        grid-template-columns: 1fr;
      }
    }

    .honors-section {
      .honors-grid {
        grid-template-columns: 1fr;
      }
    }
  }
}
</style>
