<template>
  <div>
    <h1>🏅 Mis Insignias</h1>
    <ul>
      <li v-for="badge in badgesStore.badges" :key="badge.id">
        {{ badge.name }}
      </li>
    </ul>
    <button @click="badgesStore.refresh">Actualizar</button>
  </div>
</template>

<script setup lang="ts">
import { useBadgesStore } from "../stores/badges";

const badgesStore = useBadgesStore();
</script>





