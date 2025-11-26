# flanks-news-app/Dockerfile

# 1) Build stage
FROM node:20-alpine AS builder
WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci

# Copy the rest of the app
COPY . .

# Build Nuxt 4 (Nitro output)
RUN npm run build

# 2) Run stage
FROM node:20-alpine AS runner
WORKDIR /app

# Nitro runtime env
ENV NITRO_PORT=3000
ENV HOST=0.0.0.0

# IMPORTANT: override News API base when running in Docker
ENV NUXT_PUBLIC_NEWS_API_BASE=http://host.docker.internal:4000

# Copy built output from builder
COPY --from=builder /app/.output ./.output

EXPOSE 3000

# Start Nitro server
CMD ["node", ".output/server/index.mjs"]