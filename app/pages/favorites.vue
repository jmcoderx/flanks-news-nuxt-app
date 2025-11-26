<template>
    <div style="display: flex; flex-direction: column; gap: 16px;">
        <h1>Favorite news</h1>
        <p v-if="favorites.length === 0">
            You don't have any favorites yet. Go back to the homepage and star a few articles.
        </p>
        <template v-else>
            <NewsCard
                v-for="(item, index) in favorites"
                :key="item.url || index"
                :title="item.title"
                :url="item.url"
                :score="item.score"
                :user="item.user"
                :age="item.age"
                :comments="item.comments"
                :is-favorite="true"
                :toggle-favorite="() => toggleFavorite(item)"
            />
        </template>
    </div>
</template>
  
<script setup>

const { favorites, toggleFavorite } = useFavorites();

</script>