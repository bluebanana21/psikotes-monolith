# ──────────────────────────────────────────────
# Stage 1 – build the Vite/React app
# ──────────────────────────────────────────────
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN npm run build

# ──────────────────────────────────────────────
# Stage 2 – serve the built app with Express
# ──────────────────────────────────────────────
FROM node:20-alpine AS runner

WORKDIR /app

# Only install express for the static file server
RUN npm install express

# Copy the built assets and the tiny static server
COPY --from=builder /app/dist ./dist
COPY frontend-server.js ./

EXPOSE 3000

ENV NODE_ENV=production

CMD ["node", "frontend-server.js"]
