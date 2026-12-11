FROM node:latest

WORKDIR /api

COPY . .

# RUN npm init -y && npm install express

RUN npm install

EXPOSE 3000

ENTRYPOINT ["node","api.js"]

