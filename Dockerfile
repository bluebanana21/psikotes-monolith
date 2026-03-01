FROM node:25

WORKDIR /app

COPY package*.json ./

RUN npm run install:all

RUN npm run migrate

COPY . .

EXPOSE 3000

EXPOSE 3005

CMD ["node", "npm run dev"]
