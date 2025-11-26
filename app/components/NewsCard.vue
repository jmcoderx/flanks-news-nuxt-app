<template>
  <article class="card">
    <header class="card-header">
      <h2>{{ title }}</h2>
      <button
        type="button"
        class="favorite-btn"
        :aria-pressed="isFavorite"
        @click="toggleFavorite">
          {{ isFavorite ? '★' : '☆' }}
      </button>
    </header>
    <p class="meta">
        <span>Score: {{ score }}</span>
        <span>User: {{ user }}</span>
        <span>Age: {{ age }}</span>
        <span>Comments: {{ comments }}</span>
    </p>
    <a :href="url" target="_blank">Read</a>
  </article>
</template>

<script setup>
defineProps({
  title: String,
  url: String,
  score: Number,
  user: String,
  age: String,
  comments: Number,
  isFavorite: {
    type: Boolean,
    default: false
  },
  toggleFavorite: {
    type: Function,
    required: true
  }
});
</script>
  
<style scoped>
.card {
  padding: 16px;
  border-radius: 8px;
  background: white;
  border: 1px solid #e5e7eb;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
}

h2 {
  margin: 0;
  font-size: 18px;
  color: #1f2937;
}

.favorite-btn {
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 20px;
  line-height: 1;
  padding: 0;
}

.favorite-btn[aria-pressed="true"] {
  color: #f59e0b;
}

.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 14px;
  color: #6b7280;
}

a {
  color: #3b82f6;
  text-decoration: none;
  font-weight: 500;
}
</style>