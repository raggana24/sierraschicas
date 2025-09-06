# Frontend (vacío)

Agregá tu proyecto (p. ej., Vite + React + Leaflet).

## Dockerfile ejemplo (desarrollo con hot-reload)
```dockerfile
# FROM node:20
# WORKDIR /app
# COPY package*.json ./
# RUN npm ci
# COPY . .
# EXPOSE 5173
# CMD ["npm","run","dev","--","--host"]
```

## Dockerfile ejemplo (build + servidor estático)
```dockerfile
# FROM node:20 AS build
# WORKDIR /app
# COPY package*.json ./
# RUN npm ci
# COPY . .
# RUN npm run build
#
# FROM nginx:alpine
# COPY --from=build /app/dist /usr/share/nginx/html
# EXPOSE 80
```

Recordá configurar `VITE_API_URL` con la URL del backend.
