<template>
  <div class="px-4 py-6 sm:px-0">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900">Mis Habilidades</h1>
      <p class="text-gray-600 mt-2">Administra tus habilidades técnicas.</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <!-- Formulario para añadir skills -->
      <SkillForm @skill-added="refreshSkills" />
      
      <!-- Lista de skills -->
      <SkillList 
        :skills="skills" 
        @skill-updated="refreshSkills"
        @skill-removed="refreshSkills" 
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useSkillsStore } from '../stores/skills'
import SkillForm from '../components/SkillForm.vue'
import SkillList from '../components/SkillList.vue'

const skillsStore = useSkillsStore()
const skills = ref(skillsStore.skills)

async function refreshSkills() {
  await skillsStore.fetchAll()
  skills.value = skillsStore.skills
  console.log('Skills actualizadas:', skills.value)
}

onMounted(() => {
  refreshSkills()
})
</script>