<script setup>
defineProps({
  xao: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <div class="Nombre-app">
    <h1 class="nombre">{{ xao }}</h1>
  </div>
</template>

<style>
h1 {
  font-weight: 500;
  font-size: 2.6rem;
  position: relative;
  color: purple;
  font-family: Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif;
}

.Nombre-app {
    background-color: rgb(45, 45, 45);
  text-align: center;
  padding: 20px;
}

* {
  box-sizing: border-box;
}
</style>
