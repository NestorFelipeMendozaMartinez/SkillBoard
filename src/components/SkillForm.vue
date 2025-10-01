<template>
  <div class="bg-white p-6 rounded-lg shadow-md">
    <h2 class="text-xl font-semibold mb-4">Añadir Nueva Habilidad</h2>
    <form @submit.prevent="addSkill" class="space-y-4">
      <div>
        <label for="name" class="block text-sm font-medium text-gray-700 mb-1">
          Nombre de la habilidad *
        </label>
        <input
          v-model="form.name"
          type="text"
          id="name"
          required
          placeholder="Ej: JavaScript, React, Node.js"
          class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:outline-none"
          :disabled="loading"
        >
      </div>
      
      <div>
        <label for="level" class="block text-sm font-medium text-gray-700 mb-1">
          Nivel de dominio (1-5) *
        </label>
        <div class="flex items-center space-x-4">
          <select
            v-model="form.level"
            id="level"
            required
            class="block w-24 rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:outline-none"
            :disabled="loading"
          >
            <option v-for="n in 5" :key="n" :value="n">{{ n }}</option>
          </select>
          <div class="flex-1">
            <div class="flex justify-between text-xs text-gray-500 mb-1">
              <span>Principiante</span>
              <span>Experto</span>
            </div>
            <div class="flex space-x-1">
              <span 
                v-for="n in 5" 
                :key="n"
                class="flex-1 h-2 rounded"
                :class="[
                  n <= form.level ? 'bg-blue-500' : 'bg-gray-200',
                  loading ? 'opacity-50' : ''
                ]"
              ></span>
            </div>
          </div>
        </div>
      </div>
      
      <button
        type="submit"
        :disabled="loading || !form.name"
        class="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
      >
        <span v-if="loading">Añadiendo...</span>
        <span v-else>Añadir Habilidad</span>
      </button>

      <div v-if="error" class="p-3 bg-red-50 border border-red-200 rounded-md">
        <p class="text-red-700 text-sm">{{ error }}</p>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useSkillsStore } from '../stores/skills.ts'
import type { Skill } from '../types/skill'

const emit = defineEmits<{
  skillAdded: []
}>()

const skillsStore = useSkillsStore()

const loading = ref(false)
const error = ref('')

const form = reactive({
  name: '',
  level: 1
})

async function addSkill() {
  if (!form.name.trim()) {
    error.value = 'Por favor completa el nombre de la habilidad'
    return
  }

  loading.value = true
  error.value = ''

  try {
    console.log('🔄 Intentando añadir skill:', form)
    
    await skillsStore.add({
      name: form.name.trim(),
      level: form.level
    })
    
    // Reset form
    form.name = ''
    form.level = 1
    
    emit('skillAdded')
    console.log('✅ Habilidad añadida correctamente')
    
  } catch (err) {
    console.error('❌ ERROR DETALLADO:', err)
    error.value = `Error al añadir la habilidad: ${err.message || 'Intenta nuevamente.'}`
  } finally {
    loading.value = false
  }
}
</script>