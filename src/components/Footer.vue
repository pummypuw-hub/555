<template>
  <footer class="footer">
    <div class="footer-container">
      <div class="footer-content">
        <div class="footer-section brand-info">
          <div class="footer-logo">
            <el-icon class="logo-icon" size="40"><WineCup /></el-icon>
            <div class="logo-text">
              <h3>贵州茅台</h3>
              <span>GUIZHOU MAOTAI</span>
            </div>
          </div>
          <p class="brand-desc">
            贵州茅台酒股份有限公司是中国酱香型白酒的典范企业，
            传承千年酿造技艺，坚守匠心品质，打造中国民族品牌。
          </p>
          <div class="social-links">
            <el-tooltip content="微信公众号" placement="top">
              <el-icon size="24"><ChatDotRound /></el-icon>
            </el-tooltip>
            <el-tooltip content="微博" placement="top">
              <el-icon size="24"><Share /></el-icon>
            </el-tooltip>
            <el-tooltip content="抖音" placement="top">
              <el-icon size="24"><VideoCamera /></el-icon>
            </el-tooltip>
            <el-tooltip content="天猫旗舰店" placement="top">
              <el-icon size="24"><ShoppingBag /></el-icon>
            </el-tooltip>
          </div>
        </div>

        <div class="footer-section quick-links">
          <h4>快速导航</h4>
          <ul>
            <li><router-link to="/">首页</router-link></li>
            <li><router-link to="/products">产品中心</router-link></li>
            <li><router-link to="/brand">品牌故事</router-link></li>
            <li><router-link to="/news">新闻动态</router-link></li>
            <li><router-link to="/stores">门店查询</router-link></li>
          </ul>
        </div>

        <div class="footer-section customer-service">
          <h4>客户服务</h4>
          <ul>
            <li><a href="javascript:;">购物指南</a></li>
            <li><a href="javascript:;">支付方式</a></li>
            <li><a href="javascript:;">配送说明</a></li>
            <li><a href="javascript:;">退换货政策</a></li>
            <li><a href="javascript:;">常见问题</a></li>
          </ul>
        </div>

        <div class="footer-section contact-info">
          <h4>联系我们</h4>
          <div class="contact-item">
            <el-icon><Phone /></el-icon>
            <span>400-818-9999</span>
          </div>
          <div class="contact-item">
            <el-icon><Message /></el-icon>
            <span>service@maotai.com</span>
          </div>
          <div class="contact-item">
            <el-icon><Location /></el-icon>
            <span>贵州省遵义市仁怀市茅台镇</span>
          </div>
          <div class="contact-item">
            <el-icon><Clock /></el-icon>
            <span>周一至周日 9:00-21:00</span>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <div class="bottom-content">
          <p class="copyright">
            © 2024 贵州茅台酒股份有限公司 版权所有
          </p>
          <div class="legal-links">
            <a href="javascript:;">隐私政策</a>
            <span class="divider">|</span>
            <a href="javascript:;">使用条款</a>
            <span class="divider">|</span>
            <a href="javascript:;">网站地图</a>
            <span class="divider">|</span>
            <a href="javascript:;">ICP备案</a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
</script>

<style lang="scss" scoped>
.footer {
  background: linear-gradient(180deg, $ink-dark 0%, $ink-black 100%);
  color: $text-light;
  border-top: 2px solid $gold;

  .footer-container {
    max-width: 1400px;
    margin: 0 auto;
    padding: 0 20px;
  }

  .footer-content {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 1.5fr;
    gap: 40px;
    padding: 60px 0;
  }

  .footer-section {
    h4 {
      color: $white;
      font-size: 18px;
      margin-bottom: 20px;
      position: relative;

      &::after {
        content: '';
        position: absolute;
        bottom: -8px;
        left: 0;
        width: 40px;
        height: 2px;
        background: $gold;
      }
    }

    ul {
      li {
        margin-bottom: 12px;

        a {
          color: $text-light;
          transition: color $transition-normal;

          &:hover {
            color: $gold;
          }
        }
      }
    }
  }

  .brand-info {
    .footer-logo {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 20px;

      .logo-icon {
        color: $gold;
      }

      .logo-text {
        h3 {
          font-size: 20px;
          color: $gold;
          margin: 0;
        }

        span {
          font-size: 10px;
          color: $text-light;
        }
      }
    }

    .brand-desc {
      font-size: 14px;
      line-height: 1.8;
      margin-bottom: 20px;
    }

    .social-links {
      display: flex;
      gap: 16px;

      .el-icon {
        color: $text-light;
        cursor: pointer;
        transition: all $transition-normal;
        padding: 8px;
        border-radius: 50%;
        background: rgba($white, 0.05);

        &:hover {
          color: $gold;
          background: rgba($gold, 0.1);
          transform: translateY(-2px);
        }
      }
    }
  }

  .contact-info {
    .contact-item {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 16px;
      font-size: 14px;

      .el-icon {
        color: $gold;
        font-size: 18px;
      }
    }
  }

  .footer-bottom {
    border-top: 1px solid rgba($white, 0.1);
    padding: 25px 0;

    .bottom-content {
      display: flex;
      justify-content: space-between;
      align-items: center;

      .copyright {
        font-size: 14px;
        margin: 0;
      }

      .legal-links {
        display: flex;
        gap: 10px;

        a {
          color: $text-light;
          font-size: 14px;
          transition: color $transition-normal;

          &:hover {
            color: $gold;
          }
        }

        .divider {
          color: rgba($white, 0.2);
        }
      }
    }
  }
}

@media (max-width: 1024px) {
  .footer {
    .footer-content {
      grid-template-columns: repeat(2, 1fr);
      gap: 30px;
    }

    .footer-bottom {
      .bottom-content {
        flex-direction: column;
        gap: 15px;
        text-align: center;
      }
    }
  }
}

@media (max-width: 768px) {
  .footer {
    .footer-content {
      grid-template-columns: 1fr;
      gap: 40px;
    }
  }
}
</style>
