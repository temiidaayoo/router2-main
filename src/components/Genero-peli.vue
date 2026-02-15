<script setup>
defineProps({
  genero: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <div class="nombre-genero">
    <h1 class="genero">{{ genero }}</h1>
  </div>
</template>

<style>
.nombre-genero h1 {
  text-align: left;
  color: plum;
}
</style>
