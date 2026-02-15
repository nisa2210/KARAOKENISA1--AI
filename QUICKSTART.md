# 🚀 Guía de Inicio Rápido - Karaoke AI

## En 5 Minutos ⏱️

### Opción 1: Docker (Recomendado)

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/karaoke-ai.git
cd karaoke-ai

# 2. Configurar variables de entorno
cp backend/.env.example backend/.env
cp ai-service/.env.example ai-service/.env
cp frontend/.env.example frontend/.env

# 3. Levantar todos los servicios
docker-compose up -d

# 4. ¡Listo! Abre tu navegador
# Frontend: http://localhost:3000
# Backend API: http://localhost:5000
# AI Service: http://localhost:8000/docs
```

### Opción 2: Desarrollo Local

#### 1. Backend

```bash
cd backend
npm install
cp .env.example .env

# Configurar base de datos
npx prisma migrate dev
npx prisma generate

# Iniciar servidor
npm run dev
```

#### 2. Servicio de IA

```bash
cd ai-service
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt

# Iniciar servicio
uvicorn main:app --reload --port 8000
```

#### 3. Frontend

```bash
cd frontend
npm install
cp .env.example .env

# Iniciar desarrollo
npm run dev
```

## 📝 Primeros Pasos

### 1. Registrar Usuario

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "usuario@ejemplo.com",
    "username": "usuario",
    "password": "password123",
    "displayName": "Mi Nombre"
  }'
```

### 2. Iniciar Sesión

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "usuario@ejemplo.com",
    "password": "password123"
  }'
```

### 3. Subir Canción (Requiere Auth)

```bash
curl -X POST http://localhost:5000/api/songs \
  -H "Authorization: Bearer TU_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Mi Canción",
    "artist": "Artista",
    "duration": 180,
    "originalAudio": "url-del-audio",
    "genre": "Pop"
  }'
```

### 4. Separar Audio con IA

```bash
curl -X POST http://localhost:8000/api/separate \
  -F "file=@mi-cancion.mp3"
```

## 🔧 Comandos Útiles

### Docker

```bash
# Ver logs
docker-compose logs -f

# Reconstruir servicios
docker-compose build

# Detener servicios
docker-compose down

# Eliminar todo (incluido volúmenes)
docker-compose down -v
```

### Backend

```bash
# Prisma Studio (GUI para la BD)
cd backend
npx prisma studio

# Crear migración
npx prisma migrate dev --name nombre_migracion

# Reset database
npx prisma migrate reset
```

### Pruebas

```bash
# Backend tests
cd backend && npm test

# Frontend tests  
cd frontend && npm test

# AI Service tests
cd ai-service && pytest
```

## 🎯 Próximos Pasos

1. Lee la [Documentación Completa](docs/ARCHITECTURE.md)
2. Explora la [API Documentation](docs/API.md)
3. Revisa el [Roadmap](docs/ROADMAP.md)
4. Contribuye al proyecto

## ❓ Problemas Comunes

### Puerto ya en uso

```bash
# Cambiar puerto en docker-compose.yml
ports:
  - "3001:3000"  # En lugar de 3000:3000
```

### Error de conexión a la base de datos

```bash
# Verificar que PostgreSQL esté corriendo
docker-compose ps

# Ver logs de la base de datos
docker-compose logs postgres
```

### Spleeter no se instala

```bash
# Instalar dependencias del sistema primero
sudo apt-get install ffmpeg libsndfile1
```

## 📚 Recursos

- [README Principal](../README.md)
- [Arquitectura](docs/ARCHITECTURE.md)
- [API Docs](docs/API.md)
- [Deployment](docs/DEPLOYMENT.md)

---

¿Problemas? Abre un [Issue](https://github.com/tu-usuario/karaoke-ai/issues)
