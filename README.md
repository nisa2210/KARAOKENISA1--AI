# 🎤 Karaoke AI - Proyecto Completo

Aplicación de karaoke con inteligencia artificial para separación de voces, análisis de pitch en tiempo real y sistema de puntuación.

## 🌟 Características

- ✅ Separación de voz/instrumental usando IA (Spleeter)
- ✅ Análisis de pitch en tiempo real
- ✅ Sistema de puntuación basado en afinación
- ✅ Letras sincronizadas
- ✅ Grabación de interpretaciones
- ✅ Gestión de usuarios y rankings
- ✅ Biblioteca de canciones
- ✅ Interfaz moderna y responsive

## 🏗️ Arquitectura

```
karaoke-ai-complete/
├── backend/          # API REST (Node.js + Express + TypeScript)
├── frontend/         # UI (React + TypeScript + Vite)
├── ai-service/       # Servicio de IA (Python + FastAPI)
├── database/         # PostgreSQL + Prisma
├── docs/             # Documentación
└── docker-compose.yml
```

## 🛠️ Stack Tecnológico

### Backend
- Node.js 20
- Express.js
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT Auth
- Socket.IO

### Frontend
- React 18
- TypeScript
- Vite
- Tailwind CSS
- Zustand (State)
- Web Audio API
- WaveSurfer.js

### Servicio de IA
- Python 3.10
- FastAPI
- Spleeter (separación de voces)
- Librosa (análisis de audio)
- Aubio (detección de pitch)
- NumPy

### DevOps
- Docker
- Docker Compose
- GitHub Actions
- AWS S3 (almacenamiento)

## 🚀 Inicio Rápido

### Prerequisitos

- Docker y Docker Compose
- Node.js 20+ (para desarrollo local)
- Python 3.10+ (para desarrollo local)

### Instalación con Docker (Recomendado)

```bash
# 1. Clonar repositorio
git clone https://github.com/tu-usuario/karaoke-ai.git
cd karaoke-ai

# 2. Configurar variables de entorno
cp .env.example .env
# Edita .env con tus configuraciones

# 3. Levantar todos los servicios
docker-compose up -d

# 4. Acceder a la aplicación
Frontend:     http://localhost:3000
Backend API:  http://localhost:5000
AI Service:   http://localhost:8000/docs
```

### Instalación Manual (Desarrollo)

#### Backend
```bash
cd backend
npm install
cp .env.example .env
npx prisma migrate dev
npm run dev
```

#### Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

#### Servicio de IA
```bash
cd ai-service
python -m venv venv
source venv/bin/activate  # En Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

## 📚 Documentación

- [Guía de Instalación Completa](docs/SETUP.md)
- [Arquitectura del Sistema](docs/ARCHITECTURE.md)
- [API Documentation](docs/API.md)
- [Guía de Desarrollo](docs/DEVELOPMENT.md)
- [Deployment](docs/DEPLOYMENT.md)

## 🔑 Variables de Entorno

### Backend (.env)
```env
DATABASE_URL="postgresql://user:password@localhost:5432/karaoke"
JWT_SECRET="tu-secret-key-muy-segura"
PORT=5000
NODE_ENV=development
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000
VITE_AI_SERVICE_URL=http://localhost:8000
```

### AI Service (.env)
```env
MODEL_PATH=./models
UPLOAD_PATH=./uploads
MAX_FILE_SIZE=100000000
```

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test

# AI Service tests
cd ai-service
pytest
```

## 📦 Scripts Disponibles

### Backend
- `npm run dev` - Modo desarrollo con hot reload
- `npm run build` - Build para producción
- `npm start` - Ejecutar en producción
- `npm test` - Ejecutar tests
- `npm run prisma:migrate` - Aplicar migraciones

### Frontend
- `npm run dev` - Servidor de desarrollo
- `npm run build` - Build para producción
- `npm run preview` - Preview del build
- `npm test` - Ejecutar tests

### AI Service
- `uvicorn main:app --reload` - Modo desarrollo
- `pytest` - Ejecutar tests

## 🐳 Docker Commands

```bash
# Levantar todos los servicios
docker-compose up -d

# Ver logs
docker-compose logs -f

# Reconstruir servicios
docker-compose build

# Detener servicios
docker-compose down

# Eliminar volúmenes
docker-compose down -v
```

## 🗄️ Base de Datos

### Migraciones

```bash
# Crear nueva migración
cd backend
npx prisma migrate dev --name nombre_migracion

# Aplicar migraciones
npx prisma migrate deploy

# Reset database (desarrollo)
npx prisma migrate reset
```

### Prisma Studio

```bash
cd backend
npx prisma studio
# Abre en http://localhost:5555
```

## 🎯 Roadmap

### Fase 1 - MVP ✅
- [x] Configuración básica del proyecto
- [x] API REST básica
- [x] Frontend básico
- [x] Separación de voces

### Fase 2 - Core Features (En desarrollo)
- [ ] Sistema de autenticación completo
- [ ] Análisis de pitch en tiempo real
- [ ] Sistema de puntuación
- [ ] Grabación de interpretaciones

### Fase 3 - Features Avanzadas
- [ ] Modo dueto
- [ ] Efectos de voz en tiempo real
- [ ] Recomendaciones con IA
- [ ] Compartir en redes sociales

### Fase 4 - Producción
- [ ] CI/CD completo
- [ ] Monitoreo y logging
- [ ] Optimizaciones de performance
- [ ] Deploy en cloud

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/amazing-feature`)
3. Commit tus cambios (`git commit -m 'Add amazing feature'`)
4. Push a la rama (`git push origin feature/amazing-feature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más información.

## 👥 Autores

- Tu Nombre - [@tu-usuario](https://github.com/tu-usuario)

## 🙏 Agradecimientos

- [Spleeter](https://github.com/deezer/spleeter) por la separación de voces
- [Librosa](https://librosa.org/) por el análisis de audio
- [FastAPI](https://fastapi.tiangolo.com/) por el framework de Python
- Comunidad open source

## 📞 Soporte

- Issues: [GitHub Issues](https://github.com/tu-usuario/karaoke-ai/issues)
- Email: tu-email@ejemplo.com

---

Hecho con ❤️ y mucho café ☕
