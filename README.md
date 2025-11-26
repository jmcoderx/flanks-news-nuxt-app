# Flanks News Frontend (Nuxt 4)

Nuxt 4 frontend for the Flanks news challenge.

Features:

- Infinite scrolling homepage (news feed from the provided API)
- Search using the `/search?text=` endpoint (query synced with the URL)
- Favorite / unfavorite news, persisted in `localStorage`
- Dedicated `/favorites` page to view and manage favorite news

This frontend expects the **News API** from the root project to be running on `http://localhost:4000` (see the main challenge README for API setup).

---

## Run Project with Docker

From the `flanks-news-app` folder:

```bash
# Build the Docker image (run once, or whenever the Dockerfile/deps change)
docker build -t flanks-news-frontend .

# Run the frontend container on port 3000
docker run --rm --name flanks-news-frontend -p 3000:3000 flanks-news-frontend
```

Then open:

* http://localhost:3000

## Local Development

From the `flanks-news-app` folder:

```bash
npm install
npm run dev
```