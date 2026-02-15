<script setup>
import { onMounted, ref } from 'vue'
import MovieCard from './MovieCard.vue'
import { movies, getMovieInfo } from '@/assets/scripts/utils'

console.log(movies)

let moviesData = ref([])

onMounted(async () => {
  for (const movie of movies) {
    moviesData.value.push(await getMovieInfo(movie))
  }
})
</script>
<template>
  <div class="portada">
    <h1>Bienvenido a DayoFlix</h1>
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
</template>

<style>
.container-movies {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: 300px;
  gap: 20px;
}
</style>
