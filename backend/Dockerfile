FROM node:26.13.1-slim
WORKDIR /app

COPY package.json package-lock.json ./
COPY backend/package.json backend/
COPY frontend/package.json frontend/

RUN npm ci -w backend && npm cache clean --force

COPY backend backend

WORKDIR /app/backend
EXPOSE 3005
CMD ["npm", "run", "dev"]