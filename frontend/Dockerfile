FROM node:26.13.1-slim

WORKDIR /build

COPY package.json .
RUN npm i
RUN npm install tailwindcss@latest @tailwindcss/vite@latest daisyui@latest
RUN npm i @tanstack/react-query
RUN npm i read-excel-file
RUN npm i jwt-decode
RUN npm i uuid
RUN npm i xlsx
RUN npm i html2canvas-pro
RUN npm i react-select
RUN npm i react-simple-wysiwyg
RUN npm i expr-eval-fork
RUN npm i recharts

RUN npm ci && npm cache clean --force

# Copy source code into container
COPY . .

EXPOSE 3000

CMD [ "npm", "run", "dev" ]