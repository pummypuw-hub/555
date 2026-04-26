import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useProductDetailStore = defineStore('productDetail', () => {
  const showDetail = ref(false)
  const currentProduct = ref(null)

  function openDetail(product) {
    currentProduct.value = product
    showDetail.value = true
  }

  function closeDetail() {
    showDetail.value = false
    currentProduct.value = null
  }

  return {
    showDetail,
    currentProduct,
    openDetail,
    closeDetail
  }
})
