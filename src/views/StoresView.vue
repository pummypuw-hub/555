<template>
  <div class="stores-view">
    <div class="page-header">
      <div class="container">
        <h1>门店查询</h1>
        <p>查找您附近的茅台官方授权门店</p>
      </div>
    </div>

    <div class="content-section">
      <div class="container">
        <div class="search-section">
          <div class="search-form">
            <el-form :model="searchForm" :rules="rules" ref="searchFormRef" label-width="80px">
              <el-row :gutter="20">
                <el-col :span="8">
                  <el-form-item label="省份" prop="province">
                    <el-select 
                      v-model="searchForm.province" 
                      placeholder="请选择省份"
                      style="width: 100%"
                      clearable
                    >
                      <el-option 
                        v-for="province in provinces" 
                        :key="province.id" 
                        :label="province.name" 
                        :value="province.id" 
                      />
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="10">
                  <el-form-item label="关键词" prop="keyword">
                    <el-input 
                      v-model="searchForm.keyword" 
                      placeholder="输入门店名称或地址"
                      clearable
                    >
                      <template #prefix>
                        <el-icon><Search /></el-icon>
                      </template>
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item>
                    <el-button type="primary" size="large" @click="handleSearch" style="width: 100%">
                      <el-icon><Search /></el-icon>
                      搜索门店
                    </el-button>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form>
          </div>
        </div>

        <div class="results-section">
          <div class="results-info">
            <span>共找到 <strong>{{ filteredStores.length }}</strong> 家门店</span>
          </div>

          <div class="map-placeholder" v-if="filteredStores.length > 0">
            <div class="map-content">
              <el-icon size="64" color="#C41E3A"><Location /></el-icon>
              <h3>门店地图</h3>
              <p>地图功能需要接入地图服务API，此处展示占位区域</p>
              <div class="map-stores">
                <div 
                  v-for="(store, index) in filteredStores.slice(0, 6)" 
                  :key="store.id"
                  class="map-marker"
                  :style="{ top: `${20 + (index % 3) * 25}%`, left: `${10 + Math.floor(index / 3) * 40}%` }"
                >
                  <el-tooltip :content="store.name" placement="top">
                    <el-icon size="24"><Location /></el-icon>
                  </el-tooltip>
                </div>
              </div>
            </div>
          </div>

          <div class="stores-list">
            <div 
              v-for="store in filteredStores" 
              :key="store.id" 
              class="store-card hover-lift"
            >
              <div class="store-image">
                <img :src="store.image" :alt="store.name" />
                <div v-if="store.isFlagship" class="flagship-badge">
                  <el-icon><Star /></el-icon>
                  旗舰店
                </div>
              </div>
              <div class="store-info">
                <h3 class="store-name">{{ store.name }}</h3>
                <div class="store-detail">
                  <el-icon><Location /></el-icon>
                  <span>{{ store.address }}</span>
                </div>
                <div class="store-detail">
                  <el-icon><Phone /></el-icon>
                  <span>{{ store.phone }}</span>
                </div>
                <div class="store-detail">
                  <el-icon><Clock /></el-icon>
                  <span>{{ store.businessHours }}</span>
                </div>
                <div class="store-actions">
                  <el-button type="primary" size="small">
                    <el-icon><MapLocation /></el-icon>
                    导航
                  </el-button>
                  <el-button size="small">
                    <el-icon><Phone /></el-icon>
                    致电
                  </el-button>
                </div>
              </div>
            </div>
          </div>

          <el-empty v-if="filteredStores.length === 0" description="没有找到匹配的门店" />
        </div>

        <div class="contact-section">
          <div class="contact-content">
            <h3>没有找到您想要的门店？</h3>
            <p>填写以下表单，我们将尽快与您联系</p>
            
            <el-form :model="contactForm" :rules="contactRules" ref="contactFormRef" label-width="100px" class="contact-form">
              <el-row :gutter="20">
                <el-col :span="12">
                  <el-form-item label="您的姓名" prop="name">
                    <el-input v-model="contactForm.name" placeholder="请输入您的姓名" />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="联系电话" prop="phone">
                    <el-input v-model="contactForm.phone" placeholder="请输入联系电话" />
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row :gutter="20">
                <el-col :span="12">
                  <el-form-item label="所在城市" prop="city">
                    <el-input v-model="contactForm.city" placeholder="请输入所在城市" />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="需求类型" prop="type">
                    <el-select v-model="contactForm.type" placeholder="请选择需求类型" style="width: 100%">
                      <el-option label="门店咨询" value="store" />
                      <el-option label="产品咨询" value="product" />
                      <el-option label="合作洽谈" value="cooperation" />
                      <el-option label="其他" value="other" />
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-form-item label="留言内容" prop="message">
                <el-input 
                  v-model="contactForm.message" 
                  type="textarea" 
                  :rows="4" 
                  placeholder="请输入您的留言内容"
                />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" size="large" @click="handleSubmit">
                  <el-icon><Check /></el-icon>
                  提交表单
                </el-button>
                <el-button size="large" @click="resetForm">
                  重置
                </el-button>
              </el-form-item>
            </el-form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { provinces, storeList } from '@/data/stores'

const searchFormRef = ref(null)
const contactFormRef = ref(null)

const searchForm = reactive({
  province: '',
  keyword: ''
})

const rules = {
  province: [
    { required: false, message: '请选择省份' }
  ]
}

const contactForm = reactive({
  name: '',
  phone: '',
  city: '',
  type: '',
  message: ''
})

const contactRules = {
  name: [
    { required: true, message: '请输入姓名', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入联系电话', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号码', trigger: 'blur' }
  ],
  city: [
    { required: true, message: '请输入所在城市', trigger: 'blur' }
  ],
  type: [
    { required: true, message: '请选择需求类型', trigger: 'change' }
  ],
  message: [
    { required: true, message: '请输入留言内容', trigger: 'blur' },
    { min: 10, message: '留言内容至少10个字符', trigger: 'blur' }
  ]
}

const filteredStores = computed(() => {
  let result = [...storeList]

  if (searchForm.province && searchForm.province !== 'all') {
    result = result.filter(s => s.province === searchForm.province)
  }

  if (searchForm.keyword.trim()) {
    const keyword = searchForm.keyword.trim().toLowerCase()
    result = result.filter(s => 
      s.name.toLowerCase().includes(keyword) ||
      s.address.toLowerCase().includes(keyword)
    )
  }

  return result
})

function handleSearch() {
  ElMessage.success({
    message: '搜索完成',
    duration: 1500
  })
}

async function handleSubmit() {
  const valid = await contactFormRef.value.validate().catch(() => false)
  if (!valid) return

  ElMessage.success({
    message: '表单提交成功，我们将尽快与您联系！',
    duration: 3000
  })
  
  resetForm()
}

function resetForm() {
  contactFormRef.value.resetFields()
}
</script>

<style lang="scss" scoped>
.stores-view {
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
  }

  .search-section {
    background: $white;
    padding: 30px;
    border-radius: $border-radius-lg;
    margin-bottom: 30px;
    box-shadow: $shadow-sm;
  }

  .results-info {
    margin-bottom: 20px;
    color: $text-secondary;
    font-size: 14px;

    strong {
      color: $primary-red;
      font-size: 18px;
    }
  }

  .map-placeholder {
    height: 350px;
    background: $white;
    border-radius: $border-radius-lg;
    margin-bottom: 30px;
    position: relative;
    overflow: hidden;
    border: 1px solid $border-color;

    .map-content {
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, rgba($light-gray, 0.8) 0%, rgba($white, 0.8) 100%);

      h3 {
        margin: 15px 0 10px 0;
        color: $text-primary;
      }

      p {
        color: $text-light;
        margin: 0;
      }
    }

    .map-stores {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      pointer-events: none;

      .map-marker {
        position: absolute;
        color: $primary-red;
        cursor: pointer;
        animation: bounce 2s infinite;
      }
    }
  }

  .stores-list {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 25px;
    margin-bottom: 50px;
  }

  .store-card {
    display: flex;
    background: $white;
    border-radius: $border-radius-lg;
    overflow: hidden;
    border: 1px solid $border-color;

    .store-image {
      width: 200px;
      flex-shrink: 0;
      position: relative;

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .flagship-badge {
        position: absolute;
        top: 10px;
        left: 10px;
        padding: 4px 10px;
        background: linear-gradient(135deg, $gold 0%, $gold-dark 100%);
        color: $ink-black;
        font-size: 12px;
        font-weight: 600;
        border-radius: $border-radius-sm;
        display: flex;
        align-items: center;
        gap: 4px;
      }
    }

    .store-info {
      flex: 1;
      padding: 20px;

      .store-name {
        font-size: 18px;
        color: $text-primary;
        margin: 0 0 15px 0;
      }

      .store-detail {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        margin-bottom: 10px;
        font-size: 14px;
        color: $text-secondary;

        .el-icon {
          color: $primary-red;
          flex-shrink: 0;
          margin-top: 2px;
        }
      }

      .store-actions {
        display: flex;
        gap: 10px;
        margin-top: 15px;

        .el-button {
          &:first-child {
            background: linear-gradient(135deg, $primary-red 0%, $primary-red-dark 100%);
            border: none;
          }
        }
      }
    }
  }

  .contact-section {
    background: $white;
    border-radius: $border-radius-lg;
    overflow: hidden;
    box-shadow: $shadow-sm;

    .contact-content {
      padding: 40px;
      text-align: center;

      h3 {
        font-size: 24px;
        color: $text-primary;
        margin: 0 0 10px 0;
      }

      p {
        color: $text-secondary;
        margin: 0 0 30px 0;
      }

      .contact-form {
        max-width: 800px;
        margin: 0 auto;
        text-align: left;
      }
    }
  }
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-5px);
  }
}

@media (max-width: 992px) {
  .stores-view {
    .stores-list {
      grid-template-columns: 1fr;
    }
  }
}

@media (max-width: 768px) {
  .stores-view {
    .store-card {
      flex-direction: column;

      .store-image {
        width: 100%;
        height: 180px;
      }
    }

    .map-placeholder {
      height: 250px;
    }
  }
}

@media (max-width: 576px) {
  .stores-view {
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
