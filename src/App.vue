<template>
  <nav>
    <RouterLink to="/">Accueil</RouterLink>
    <RouterLink to="/admin">Admin</RouterLink>
  </nav>
  <RouterView />
</template>

<style scoped>
nav {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  border-bottom: 1px solid #ccc;
}
</style>
