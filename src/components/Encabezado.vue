<script setup>
defineProps({
  app: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <div class="logo">
    <h1>{{ app }}</h1>
  </div>
</template>

<style scoped>
.logo h1 {
  font-weight: 700;
  font-size: 1.8rem;
  color: plum;
  margin: 0;
  font-family: 'Arial Black', sans-serif;
  letter-spacing: -1px;
}

* {
  box-sizing: border-box;
}
</style>
