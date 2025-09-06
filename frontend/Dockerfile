# Rellená este Dockerfile según tu stack (Vite/React, etc.).
# Ejemplos en frontend/README.md
FROM node:20
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
EXPOSE 5173
CMD ["npm","run","dev","--","--host"]