<template>
  <div>
    <nav style="background: blue; padding: 1rem;">
      <router-link to="/" style="color: white; margin: 0 1rem;">Hogar</router-link>
      <router-link to="/skills" style="color: white; margin: 0 1rem;">Habilidades</router-link>
      <router-link to="/badges" style="color: white; margin: 0 1rem;">Insignias</router-link>
    </nav>
    <router-view />
  </div>
</template>
