# ──────────────────────────────────────────────
# Stage 1 – dependencies
# ──────────────────────────────────────────────
FROM node:20-alpine AS deps

WORKDIR /app

COPY package*.json ./
RUN npm install --omit=dev

# ──────────────────────────────────────────────
# Stage 2 – production image
# ──────────────────────────────────────────────
FROM node:20-alpine AS runner

WORKDIR /app

# Install tsx globally so we can run TypeScript directly
RUN npm install -g tsx

# Copy production node_modules from deps stage
COPY --from=deps /app/node_modules ./node_modules

# Copy source code
COPY . .

# Create uploads directory (used by multer / file uploads)
RUN mkdir -p src/uploads

EXPOSE 3005

ENV NODE_ENV=production

CMD ["tsx", "src/server/index.ts"]
