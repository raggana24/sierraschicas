# Backend (vacío)

Agregá acá tu proyecto. Algunas opciones:

## Opción A: Spring Boot (Maven)
- Crear `pom.xml` y código en `src/`
- Dockerfile ejemplo:
```dockerfile
# build
# FROM maven:3.9-eclipse-temurin-21 AS build
# WORKDIR /app
# COPY pom.xml .
# RUN mvn -q -DskipTests dependency:go-offline
# COPY src ./src
# RUN mvn -q -DskipTests package
#
# runtime
# FROM eclipse-temurin:21-jre
# WORKDIR /app
# COPY --from=build /app/target/*.jar app.jar
# EXPOSE 8080
# ENTRYPOINT ["java","-jar","/app/app.jar"]
```

## Opción B: Node.js + Express
- Crear `package.json` y código en `src/`
- Dockerfile ejemplo:
```dockerfile
# FROM node:20
# WORKDIR /app
# COPY package*.json ./
# RUN npm ci
# COPY . .
# EXPOSE 8080
# CMD ["npm","start"]
```

## Opción C: Python + FastAPI
- Crear `pyproject.toml`/`requirements.txt` y código en `src/`
- Dockerfile ejemplo:
```dockerfile
# FROM python:3.12-slim
# WORKDIR /app
# COPY requirements.txt ./
# RUN pip install -r requirements.txt
# COPY . .
# EXPOSE 8080
# CMD ["uvicorn","app:app","--host","0.0.0.0","--port","8080"]
```
