<script setup>
import { onMounted, ref } from 'vue'
import MovieCard from '@/components/MovieCard.vue'
import { movies, getMovieInfo } from '@/assets/scripts/utils'

let moviesData = ref([])

onMounted(async () => {
  for (const movie of movies) {
    const movieInfo = await getMovieInfo(movie)
    // Filtrar solo películas que contengan "Animation" en el género
    if (movieInfo.Genre && movieInfo.Genre.includes('Animation')) {
      moviesData.value.push(movieInfo)
    }
  }
})
</script>

<template>
  <main>
    <div class="genero-container">
      <h1 class="genero">Animación</h1>
      <div class="container-movies">
        <MovieCard
          v-for="movie in moviesData"
          :key="movie.imdbID"
          :poster="movie.Poster"
          :title="movie.Title"
          :id="movie.imdbID"
        />
      </div>
    </div>
  </main>
</template>

<style scoped>
.genero-container {
  background-color: black;
  padding: 20px;
}

.genero {
  text-align: left;
  color: plum;
  margin-bottom: 20px;
}

.container-movies {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: 300px;
  gap: 20px;
}
</style>
