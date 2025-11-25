<template>
    <article class="card">
        <h2>{{ title }}</h2>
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
    comments: Number
});
</script>
  
<style scoped>
.card {
    padding: 16px;
    border-radius: 8px;
    background: white;
    border: 1px solid #e5e7eb;
}

h2 {
  margin: 0;
  font-size: 18px;
  color: #1f2937;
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