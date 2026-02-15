<script setup>
import { onMounted, ref, computed } from 'vue'
import MovieCard from '@/components/MovieCard.vue'
import { movies, getMovieInfo } from '@/assets/scripts/utils'

const moviesData = ref([])
const searchQuery = ref('')

onMounted(async () => {
  for (const movie of movies) {
    moviesData.value.push(await getMovieInfo(movie))
  }
})

const filteredMovies = computed(() => {
  if (!searchQuery.value) {
    return moviesData.value
  }
  const query = searchQuery.value.toLowerCase()
  return moviesData.value.filter(movie => 
    movie.Title.toLowerCase().includes(query) ||
    movie.Genre.toLowerCase().includes(query) ||
    movie.Director.toLowerCase().includes(query) ||
    movie.Year.includes(query)
  )
})
</script>

<template>
  <main>
    <div class="home-container">
      <h1>Bienvenido a DayoFlix</h1>
      
      <div class="search-container">
        <input 
          type="text" 
          v-model="searchQuery" 
          placeholder="Buscar por título, género, director o año..."
          class="search-input"
        />
      </div>

      <div class="container-movies">
        <MovieCard
          v-for="movie in filteredMovies"
          :key="movie.imdbID"
          :poster="movie.Poster"
          :title="movie.Title"
          :id="movie.imdbID"
        />
      </div>

      <p v-if="filteredMovies.length === 0 && searchQuery" class="no-results">
        No se encontraron películas para "{{ searchQuery }}"
      </p>
    </div>
  </main>
</template>

<style scoped>
main {
  background-color: #141414;
}

.home-container {
  padding: 20px;
}

.home-container h1 {
  color: plum;
  text-align: center;
  margin-bottom: 20px;
}

.search-container {
  display: flex;
  justify-content: center;
  margin-bottom: 30px;
}

.search-input {
  width: 100%;
  max-width: 500px;
  padding: 12px 20px;
  font-size: 16px;
  border: 2px solid plum;
  border-radius: 25px;
  background-color: #2a2a2a;
  color: white;
  outline: none;
  transition: border-color 0.3s, box-shadow 0.3s;
}

.search-input::placeholder {
  color: #888;
}

.search-input:focus {
  border-color: plum;
  box-shadow: 0 0 10px rgba(255, 69, 0, 0.3);
}

.container-movies {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: 300px;
  gap: 20px;
}

.no-results {
  text-align: center;
  color: #888;
  font-size: 18px;
  margin-top: 20px;
}

@media (max-width: 1024px) {
  .container-movies {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .container-movies {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .container-movies {
    grid-template-columns: 1fr;
  }
}
</style>
