<template>
  <nav>
    <RouterLink to="/">Accueil</RouterLink>
    <RouterLink to="/admin">Admin</RouterLink>
  </nav>
  <RouterView />
</template>

<style>
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: system-ui, sans-serif;
  background: #f5f5f5;
  color: #1a1a1a;
}
</style>

<style scoped>
nav {
  display: flex;
  gap: 1rem;
  padding: 1rem 2rem;
  background: #fff;
  border-bottom: 1px solid #e0e0e0;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06);
}

nav a {
  text-decoration: none;
  color: #555;
  font-weight: 500;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
}

nav a.router-link-active {
  color: #e07b39;
  background: #fff3eb;
}
</style>
