# Docker Quick Start Guide

## 🚀 Running with Docker

### Prerequisites
- Docker and Docker Compose installed
- Java 17 (for building backend JAR)
- Node.js 18+ (for building frontend)

### First Time Setup

1. **Build the backend JAR:**
   ```bash
   cd backend
   mvn clean package -DskipTests
   cd ..
   ```

2. **Build and start all services:**
   ```bash
   docker-compose up -d
   ```

3. **Access the application:**
   - Frontend: http://localhost
   - Backend API: http://localhost:8081
   - PostgreSQL: localhost:5432

### Useful Commands

```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f

# Rebuild after code changes
docker-compose up -d --build

# Stop and remove all (including volumes - WARNING: deletes data)
docker-compose down -v
```

### Environment Variables

For production, create a `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
# Edit .env with your actual credentials
```

### File Migration Between Servers

See `docker_deployment_guide.md` in the artifacts folder for complete migration instructions.

**Quick backup:**
```bash
docker run --rm -v school-uploads:/data -v $(pwd):/backup ubuntu \
  tar czf /backup/uploads-backup.tar.gz -C /data .
```

**Quick restore:**
```bash
docker run --rm -v school-uploads:/data -v $(pwd):/backup ubuntu \
  tar xzf /backup/uploads-backup.tar.gz -C /data
```

## 📁 Docker Files Structure

```
school/
├── docker-compose.yml          # Orchestration config
├── .env.example                # Environment template
├── backend/
│   ├── Dockerfile              # Backend container
│   └── .dockerignore          # Exclude build files
└── frontend/
    ├── Dockerfile              # Frontend container
    ├── nginx.conf              # Nginx config
    └── .dockerignore          # Exclude node_modules
```
