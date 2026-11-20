FROM node:26.13.1-slim

WORKDIR /

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 3000

