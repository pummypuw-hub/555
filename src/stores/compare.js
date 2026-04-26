import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCompareStore = defineStore('compare', () => {
  const items = ref([])
  const maxCompare = 4

  const totalItems = computed(() => items.value.length)

  function isInCompare(productId) {
    return items.value.some(item => item.id === productId)
  }

  function addToCompare(product) {
    if (items.value.length >= maxCompare) {
      return { success: false, message: `最多只能对比 ${maxCompare} 个产品' }
    }
    
    if (isInCompare(product.id)) {
      return { success: false, message: '该产品已在对比列表中' }
    }

    items.value.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
      specifications: product.specifications
    })

    return { success: true, message: '已添加到对比列表' }
  }

  function removeFromCompare(productId) {
    const index = items.value.findIndex(item => item.id === productId)
    if (index > -1) {
      items.value.splice(index, 1)
    }
  }

  function clearCompare() {
    items.value = []
  }

  return {
    items,
    totalItems,
    maxCompare,
    isInCompare,
    addToCompare,
    removeFromCompare,
    clearCompare
  }
})
