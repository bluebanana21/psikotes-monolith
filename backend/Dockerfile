FROM node:26.13.1-slim

WORKDIR /build

COPY package.json .
RUN npm i
RUN npm i react
RUN npm i nodemailer
RUN npm i react-email
RUN npm i ws
RUN npm i uuid
RUN npm i formidable
RUN npm i expr-eval-fork

ENV DATABASE_HOST=value

RUN npm ci && npm cache clean --force

COPY . .

EXPOSE 3005

CMD [ "npm", "run", "dev" ]