import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Skill } from '../types/skill'
import { http } from '../api/http'

export const useSkillsStore = defineStore('skills', () => {
  const skills = ref<Skill[]>([])

  const averageLevel = computed(() => {
    if (skills.value.length === 0) return 0
    const total = skills.value.reduce((sum, skill) => sum + skill.level, 0)
    return Math.round((total / skills.value.length) * 10) / 10
  })

  async function fetchAll() {
    try {
      console.log('🔄 Fetching skills...')
      const response = await http.get<Skill[]>('/skills')
      console.log('✅ Skills fetched:', response.data)
      skills.value = response.data
    } catch (error) {
      console.error('❌ Error fetching skills:', error)
      console.error('❌ Error details:', error.message)
      skills.value = []
    }
  }

  async function add(skill: Omit<Skill, 'id'>) {
    try {
      console.log('📤 Adding skill:', skill)
      const response = await http.post<Skill>('/skills', skill)
      console.log('✅ Skill added:', response.data)
      skills.value.push(response.data)
      return response.data
    } catch (error) {
      console.error('❌ Error adding skill:', error)
      console.error('❌ Error details:', error.message)
      console.error('❌ Error code:', error.code)
      throw error
    }
  }

  async function update(id: string, updates: Partial<Skill>) {
    try {
      const response = await http.patch<Skill>(`/skills/${id}`, updates)
      const index = skills.value.findIndex(skill => skill.id === id)
      if (index !== -1) {
        skills.value[index] = response.data
      }
      return response.data
    } catch (error) {
      console.error('Error updating skill:', error)
      throw error
    }
  }

  async function remove(id: string) {
    try {
      await http.delete(`/skills/${id}`)
      skills.value = skills.value.filter(skill => skill.id !== id)
    } catch (error) {
      console.error('Error deleting skill:', error)
      throw error
    }
  }

  return {
    skills,
    averageLevel,
    fetchAll,
    add,
    update,
    remove
  }
})