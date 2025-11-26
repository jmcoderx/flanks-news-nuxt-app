import { ref, computed } from 'vue';

type NewsItem = {
  title: string
  url: string
  score: number
  user: string
  age: string
  comments: number
};

export type FavoriteItem = NewsItem;

const STORAGE_KEY = 'favorites';
const favorites = ref<FavoriteItem[]>([]);
const favoriteUrls = new Set<string>();

function loadFromStorage() {
    if (!import.meta.client) {
        return
    } 
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
        return
    } 
    const parsed = JSON.parse(raw) as FavoriteItem[];
    favorites.value = parsed;
    favoriteUrls.clear();
    for (const item of parsed) {
        favoriteUrls.add(item.url);
    }
}

function isFavorite(item: FavoriteItem): boolean {
    return favorites.value.some((fav) => fav.url === item.url);
}

function toggleFavorite(item: FavoriteItem) {
    const url = item.url;
    if (favoriteUrls.has(url)) {
      favoriteUrls.delete(url);
      favorites.value = favorites.value.filter((fav) => fav.url !== url);
    } else {
      favoriteUrls.add(url);
      favorites.value.push(item);
    }
    if (import.meta.client) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites.value));
    }
}

const favoriteCount = computed(() => favorites.value.length);

if (import.meta.client) {
    loadFromStorage();
}

export function useFavorites() {
    return {
        favorites,
        favoriteCount,
        isFavorite,
        toggleFavorite
    };
}
