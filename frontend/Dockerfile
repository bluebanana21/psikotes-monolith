FROM node:26.13.1-slim
WORKDIR /app

# Manifests only, so the install layer is cached until dependencies change
COPY package.json package-lock.json ./
COPY backend/package.json backend/
COPY frontend/package.json frontend/

# Install only what the frontend workspace needs
RUN npm ci -w frontend && npm cache clean --force

COPY frontend frontend

WORKDIR /app/frontend
EXPOSE 3000
CMD ["npm", "run", "dev"]