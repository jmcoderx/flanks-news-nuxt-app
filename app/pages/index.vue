<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const { items, fetchNews } = useNews();
const loadMoreRef = ref(null);
let observer = null;

function createIntersectionObserver() {
  observer = new IntersectionObserver((entries) => {
    const entry = entries[0];
    if (entry.isIntersecting) {
      fetchNews();
    }
  });

  if (loadMoreRef.value) {
    observer.observe(loadMoreRef.value);
  }
}

onMounted(() => {
  fetchNews();
  createIntersectionObserver();
});

onUnmounted(() => {
  if (observer && loadMoreRef.value) {
    observer.unobserve(loadMoreRef.value);
  }
});

</script>

<template>
    <div style="display: flex; flex-direction: column; gap: 16px;">
        <NewsCard
            v-for="(item, index) in items"
            :key="index"
            :title="item.title"
            :url="item.url"
            :score="item.score"
            :user="item.user"
            :age="item.age"
            :comments="item.comments"
        />
        <!-- Sentinel for infinite scroll -->
        <div ref="loadMoreRef" style="height: 1px;"></div>
    </div>
</template>

