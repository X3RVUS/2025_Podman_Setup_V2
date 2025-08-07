# Build-Phase
FROM node:20 AS build

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm install
COPY . .
RUN npm run build

# Produktions-Phase mit NGINX
FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html

# API-Proxy für /api an das Backend
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
