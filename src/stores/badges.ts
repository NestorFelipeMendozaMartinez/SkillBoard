import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Badge } from '../types/badge'
import { http } from '../api/http'

export const useBadgesStore = defineStore('badges', () => {
  const badges = ref<Badge[]>([])

  async function refresh() {
    try {
      const response = await http.get<Badge[]>('/badges')
      badges.value = response.data
    } catch (error) {
      console.error('Error fetching badges:', error)
      badges.value = []
    }
  }

  return {
    badges,
    refresh
  }
})