# syntax=docker/dockerfile:1

FROM node:20.12-alpine AS base

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm ci

COPY . .

EXPOSE 3000

CMD ["npm", "run", "start:prod"]
