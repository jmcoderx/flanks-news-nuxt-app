<template>
    <div class="app">
        <header class="header">
            <div class="inner">
                <h1>Flanks News</h1>
                <nav class="nav">
                    <NuxtLink to="/">Home</NuxtLink>
                    <NuxtLink to="/favorites">Favorites</NuxtLink>
                </nav>
            </div>
        </header>
        <main class="main">
            <slot />
        </main>
    </div>
</template>

<style scoped>

:global(html), :global(body) {
  margin: 0;
  padding: 0;
  height: 100%;
}

.app {
    min-height: 100vh;
    background: #f9fafb;
}

.inner {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

h1 {
    margin: 0;
    font-size: 28px;
    font-weight: 700;
    color: #1f2937;
}

.nav {
    display:
    flex;
    gap: 32px;
}

a {
    color: #4b5563;
    text-decoration: none;
    font-weight: 500;
}

a:hover {
    color: #111;
}

a.router-link-active {
    color: #3b82f6;
}

.main {
    max-width: 1200px;
    margin: 40px auto;
    padding: 0 24px;
}

</style>