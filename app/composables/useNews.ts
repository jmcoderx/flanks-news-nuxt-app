import { ref } from 'vue';

type NewsItem = {
  title: string
  url: string
  score: number
  user: string
  age: string
  comments: number
}

export function useNews() {
const items = ref<NewsItem[]>([]);
const page = ref(1);
const loading = ref(false);
const search = ref('');

async function fetchNews() {
  if (loading.value) {
    return
  }
  loading.value = true;

  try {
    const data = await $fetch(`/api/news/${page.value}`) as NewsItem[];
    items.value.push(...data);
    page.value++;
  } finally {
    loading.value = false;
  }
}

return {
    items,
    page,
    loading,
    fetchNews,
    search
  }
}