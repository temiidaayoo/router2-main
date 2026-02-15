<script setup>
import { RouterLink, RouterView } from 'vue-router'
import Encabezado from './components/Encabezado.vue'
import Footer from './components/Footer.vue'
import { ref, onMounted } from 'vue'
import { movies, getMovieInfo } from './assets/scripts/utils'

let moviesData = ref([])

onMounted(async () => {
  for (const movie of movies) {
    moviesData.value.push(await getMovieInfo(movie))
    console.table(moviesData.value[0].Genre)
  }
})
</script>

<template>
  <header>
    <Encabezado app="DayoFlix" />

    <nav>
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/drama">Drama</RouterLink>
      <RouterLink to="/comedia">Comedia</RouterLink>
      <RouterLink to="/animacion">Animacion</RouterLink>
    </nav>
  </header>

  <RouterView />
  <Footer xao="Gracias por confiar en DayoFlix" />
</template>

<style scoped>
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 30px;
  background-color: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

nav {
  display: flex;
  gap: 15px;
}

nav a {
  text-decoration: none;
  color: #333;
  font-weight: 500;
  padding: 8px 16px;
  border-radius: 20px;
  transition: all 0.3s ease;
  font-size: 14px;
}

nav a:hover {
  background-color: #f0f0f0;
  color: plum;
}

nav a.router-link-exact-active {
  color: white;
  background-color: plum;
  font-weight: bold;
}
</style>
