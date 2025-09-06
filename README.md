# AccesApp (skeleton)

Estructura vacía lista para VS Code + Docker. Elegí tu stack de backend (Java Spring Boot / Node Express / FastAPI) y completá.

## Estructura
```
accesapp/
├─ backend/        # tu backend (vacío)
│  ├─ src/
│  └─ Dockerfile
├─ frontend/       # tu frontend (vacío)
│  ├─ src/
│  └─ Dockerfile
├─ docker-compose.yml
├─ .env.example
├─ .gitignore
└─ .gitattributes
```

## Pasos rápidos
1. `cp .env.example .env`
2. Completá `backend/Dockerfile` y `frontend/Dockerfile` según tu stack.
3. `docker compose up --build`
