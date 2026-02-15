<script setup>
import { ref, onMounted } from 'vue'
import { getMovieInfo } from '@/assets/scripts/utils.js'

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
})

const movie = ref(null)
const loading = ref(true)

onMounted(async () => {
  movie.value = await getMovieInfo(props.id)
  loading.value = false
})
</script>

<template>
  <div class="info-peli">
    <div v-if="loading" class="loading">Cargando...</div>
    <div v-else-if="movie" class="movie-details">
      <div class="poster">
        <img :src="movie.Poster" :alt="movie.Title" />
      </div>
      <div class="details">
        <h1>{{ movie.Title }}</h1>
        <p class="year"><strong>Año:</strong> {{ movie.Year }}</p>
        <p class="genre"><strong>Género:</strong> {{ movie.Genre }}</p>
        <p class="director"><strong>Director:</strong> {{ movie.Director }}</p>
        <p class="actors"><strong>Actores:</strong> {{ movie.Actors }}</p>
        <p class="plot"><strong>Sinopsis:</strong> {{ movie.Plot }}</p>
        <p class="rating"><strong>Puntuación:</strong> {{ movie.imdbRating }}/10</p>
        <p class="runtime"><strong>Duración:</strong> {{ movie.Runtime }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.info-peli {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.loading {
  text-align: center;
  font-size: 1.5rem;
  color: plum;
}

.movie-details {
  display: flex;
  gap: 30px;
  flex-wrap: wrap;
}

.poster img {
  max-width: 300px;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
}

.details {
  flex: 1;
  min-width: 300px;
}

.details h1 {
  color: plum;
  margin-bottom: 20px;
}

.details p {
  margin: 10px 0;
  line-height: 1.6;
}

.details strong {
  color: plum;
}

@media (max-width: 768px) {
  .movie-details {
    flex-direction: column;
    align-items: center;
  }
  
  .poster img {
    max-width: 100%;
  }
}
</style>
