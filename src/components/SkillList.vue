<template>
  <div class="bg-white p-6 rounded-lg shadow-md">
    <h2 class="text-xl font-semibold mb-4">Lista de Habilidades</h2>
    
    <div v-if="skills.length === 0" class="text-center py-8 text-gray-500">
      No hay habilidades registradas. ¡Añade tu primera habilidad!
    </div>
    
    <div v-else class="space-y-3">
      <div
        v-for="skill in skills"
        :key="skill.id"
        class="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
      >
        <div class="flex-1">
          <h3 class="font-semibold text-gray-900 text-lg">{{ skill.name }}</h3>
          <div class="flex items-center gap-4 mt-1">
            <div class="flex items-center">
              <span class="text-sm text-gray-500 mr-2">Nivel:</span>
              <div class="flex">
                <span 
                  v-for="n in 5" 
                  :key="n"
                  class="w-3 h-3 rounded-full mx-1"
                  :class="n <= skill.level ? 'bg-yellow-400' : 'bg-gray-300'"
                ></span>
              </div>
              <span class="text-sm font-medium text-gray-700 ml-2">
                ({{ skill.level }}/5)
              </span>
            </div>
          </div>
        </div>
        
        <div class="flex space-x-2">
          <button
            @click="editSkill(skill)"
            class="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors"
          >
            Editar
          </button>
          <button
            @click="removeSkill(skill.id)"
            class="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition-colors"
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>

    <!-- Estadísticas -->
    <div v-if="skills.length > 0" class="mt-6 pt-4 border-t border-gray-200">
      <div class="flex justify-between items-center text-sm text-gray-600">
        <span>Total de habilidades: <strong>{{ skills.length }}</strong></span>
        <span>Nivel promedio: <strong>{{ averageLevel }}</strong></span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useSkillsStore } from '../stores/skills'
import type { Skill } from '../types/skill'

interface Props {
  skills: Skill[]
}

const props = defineProps<Props>()
const emit = defineEmits<{
  skillUpdated: []
  skillRemoved: []
}>()

const skillsStore = useSkillsStore()
const averageLevel = skillsStore.averageLevel

async function removeSkill(id: string) {
  if (confirm('¿Estás seguro de que quieres eliminar esta habilidad?')) {
    try {
      await skillsStore.remove(id)
      emit('skillRemoved')
      console.log('✅ Habilidad eliminada correctamente')
    } catch (error) {
      console.error('❌ Error al eliminar la habilidad:', error)
      alert('Error al eliminar la habilidad')
    }
  }
}

function editSkill(skill: Skill) {
  const newLevel = prompt(`Editar nivel de "${skill.name}" (1-5):`, skill.level.toString())
  if (newLevel && parseInt(newLevel) >= 1 && parseInt(newLevel) <= 5) {
    skillsStore.update(skill.id, { level: parseInt(newLevel) })
    emit('skillUpdated')
  }
}
</script>