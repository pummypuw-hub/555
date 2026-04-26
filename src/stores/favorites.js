import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useFavoritesStore = defineStore('favorites', () => {
  const items = ref([])

  const totalItems = computed(() => items.value.length)

  function isFavorite(productId) {
    return items.value.some(item => item.id === productId)
  }

  function toggleFavorite(product) {
    const index = items.value.findIndex(item => item.id === product.id)
    
    if (index > -1) {
      items.value.splice(index, 1)
    } else {
      items.value.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category
      })
    }
  }

  function removeFromFavorites(productId) {
    const index = items.value.findIndex(item => item.id === productId)
    if (index > -1) {
      items.value.splice(index, 1)
    }
  }

  function clearFavorites() {
    items.value = []
  }

  return {
    items,
    totalItems,
    isFavorite,
    toggleFavorite,
    removeFromFavorites,
    clearFavorites
  }
})
