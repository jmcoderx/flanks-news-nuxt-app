<template>
  <div style="display: flex; flex-direction: column; gap: 16px;">
      <input
        v-model="search"
        type="text"
        placeholder="Search…"
        style="padding: 8px; width: 100%; margin-bottom: 16px;"
      />
      <NewsCard
          v-for="(item, index) in items"
          :key="item.url || index"
          :title="item.title"
          :url="item.url"
          :score="item.score"
          :user="item.user"
          :age="item.age"
          :comments="item.comments"
          :is-favorite="isFavorite(item)"
          :toggle-favorite="() => toggleFavorite(item)"
      />
      <!-- Sentinel for infinite scroll -->
      <div ref="loadMoreRef" style="height: 1px;"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue';

const { items, fetchNews, search, page } = useNews();
const { isFavorite, toggleFavorite } = useFavorites();
const route = useRoute();
const router = useRouter();
const loadMoreRef = ref(null);
let observer = null;

if (route.query.text) {
  search.value = String(route.query.text);
}

let timeoutId;
watch(search, (value) => {
  router.replace({
    query: value ? { text: value } : {}
  });
  clearTimeout(timeoutId);
  timeoutId = setTimeout(() => {
    handleSearch(value);
  }, 300);
});

function handleSearch(value) {
  if (!value) {
    items.value = [];
    page.value = 1;
    fetchNews();
    return;
  }
  $fetch('/api/search', {
    query: { text: value }
  }).then((results) => {
    items.value = results;
  });
}

function createIntersectionObserver() {
  observer = new IntersectionObserver((entries) => {
    const entry = entries[0];
    if (entry.isIntersecting && !search.value) {
      fetchNews();
    }
  });
  if (loadMoreRef.value) {
    observer.observe(loadMoreRef.value);
  }
}

onMounted(() => {
  if (search.value) {
    handleSearch(search.value);
  } else {
    fetchNews();
    createIntersectionObserver();
  }
});

onUnmounted(() => {
  if (observer && loadMoreRef.value) {
    observer.unobserve(loadMoreRef.value);
  }
});

</script>
