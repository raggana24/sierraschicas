# Rellená este Dockerfile según tu stack (Spring Boot / Express / FastAPI).
# Ejemplos en backend/README.md
FROM node:20
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev || npm i --omit=dev
COPY src ./src
EXPOSE 8080
CMD ["node","src/server.js"]