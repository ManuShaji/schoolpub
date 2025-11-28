# Docker Engine Setup Guide (Without Docker Desktop)

This guide helps you run the Little Angels School website using Docker Engine CLI without Docker Desktop.

---

## Prerequisites

- Windows 10/11 with WSL2
- Administrator access
- Basic command line knowledge

---

## Installation

### Step 1: Install WSL2

```powershell
# Run in PowerShell as Administrator
wsl --install
```

Restart your computer when prompted.

### Step 2: Install Docker Engine in WSL

```bash
# Open WSL terminal
# Update packages
sudo apt-get update
sudo apt-get install ca-certificates curl gnupg

# Add Docker's official GPG key
sudo install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg
sudo chmod a+r /etc/apt/keyrings/docker.gpg

# Set up repository
echo \
  "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu \
  $(. /etc/os-release && echo "$VERSION_CODENAME") stable" | \
  sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

# Install Docker Engine
sudo apt-get update
sudo apt-get install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
```

### Step 3: Start Docker Service

```bash
#  Start Docker daemon
sudo service docker start

# Enable auto-start (optional)
sudo systemctl enable docker
```

### Step 4: Add User to Docker Group

```bash
# Add current user to docker group
sudo usermod -aG docker $USER

# Log out and back in for changes to take effect
```

---

## Running the School Website

### Navigate to Project

```bash
cd "/mnt/c/Users/manu shaji/Documents/school"
```

### Create Environment File

```bash
# Copy example and edit
cp .env.example .env
nano .env  # Or use any text editor
```

Set your environment variables:
```properties
DB_PASSWORD=your-secure-password
JWT_SECRET=your-long-random-secret
MAIL_PASSWORD=your-gmail-app-password
```

### Build and Start Services

```bash
# Build and start all containers
docker compose up -d --build

# View logs
docker compose logs -f

# Stop watching logs: Ctrl+C
```

---

## Common Operations

### Starting Services

```bash
# Start all services
docker compose up -d

# Start specific service
docker compose up -d frontend
docker compose up -d backend
docker compose up -d postgres
```

### Stopping Services

```bash
# Stop all services
docker compose down

# Stop but keep volumes (preserves data)
docker compose stop
```

### Viewing Logs

```bash
# All services
docker compose logs

# Specific service
docker compose logs frontend
docker compose logs backend
docker compose logs postgres

# Follow logs in real-time
docker compose logs -f backend

# Last 100 lines
docker compose logs --tail=100 backend
```

### Rebuilding After Code Changes

```bash
# Rebuild specific service
docker compose up -d --build frontend
docker compose up -d --build backend

# Rebuild all
docker compose up -d --build
```

### Checking Status

```bash
# List running containers
docker ps

# List all containers (including stopped)
docker ps -a

# Check resource usage
docker stats
```

---

## Volume Management

### List Volumes

```bash
# List all volumes
docker volume ls

# Inspect upload volume
docker volume inspect school-uploads

# Inspect database volume
docker volume inspect school_postgres-data
```

### Backup Volumes

```bash
# Backup uploads
docker run --rm -v school-uploads:/data -v $(pwd):/backup ubuntu tar czf /backup/uploads-backup.tar.gz /data

# Backup database
docker exec school-postgres pg_dump -U postgres littleangels_school > backup.sql
```

### Restore Volumes

```bash
# Restore uploads
docker run --rm -v school-uploads:/data -v $(pwd):/backup ubuntu tar xzf /backup/uploads-backup.tar.gz -C /

# Restore database
docker exec -i school-postgres psql -U postgres littleangels_school < backup.sql
```

---

## Troubleshooting

### Docker Service Not Running

```bash
# Check status
sudo service docker status

# Start service
sudo service docker start

# Restart service
sudo service docker restart
```

### Permission Denied Errors

```bash
# Make sure you're in docker group
groups

# If not, add yourself
sudo usermod -aG docker $USER

# Log out and back in
```

### Port Already in Use

```bash
# Find process using port 80
sudo lsof -i :80

# Kill process
sudo kill -9 <PID>

# Or change port in docker-compose.yml
```

### Container Won't Start

```bash
# View detailed logs
docker compose logs [service-name]

# Inspect container
docker inspect school-frontend

# Remove and recreate
docker compose down
docker compose up -d --build
```

### Out of Disk Space

```bash
# Clean up unused resources
docker system prune

# Remove all unused images, containers, networks
docker system prune -a

# Check disk usage
docker system df
```

---

## Accessing the Website

- **Frontend**: http://localhost
- **Backend API**: http://localhost:8081/api
- **Admin Panel**: http://localhost/admin/login

---

## Monitoring

### Real-time Resource Usage

```bash
# All containers
docker stats

# Specific containe
docker stats school-frontend school-backend
```

### Health Checks

```bash
# Check if postgres is ready
docker exec school-postgres pg_isready -U postgres

# Test backend API
curl http://localhost:8081/api/health
```

---

## Updating the Application

### Pull Latest Code

```bash
cd "/mnt/c/Users/manu shaji/Documents/school"
git pull
```

### Rebuild and Deploy

```bash
# Stop services
docker compose down

# Rebuild
docker compose build

# Start with new code
docker compose up -d
```

---

## Complete Cleanup

### Remove Everything (Including Data!)

```bash
# Stop and remove containers
docker compose down

# Remove volumes (⚠️ DELETES ALL DATA)
docker compose down -v

# Remove images
docker rmi $(docker images -q 'school*')
```

---

## Performance Tips

1. **Limit Resources**: Edit `docker-compose.yml` to add limits:
   ```yaml
   deploy:
     resources:
       limits:
         cpus: '0.5'
         memory: 512M
   ```

2. **Prune Regularly**:
   ```bash
   # Weekly cleanup
   docker system prune -f
   ```

3. **Monitor Logs**:
   ```bash
   # Limit log size
   docker compose logs --tail=50
   ```

---

## WSL Integration Tips

### Access Files from Windows

Your project files are at:
```
\\wsl$\Ubuntu\mnt\c\Users\manu shaji\Documents\school
```

### Start WSL with Docker

Create a PowerShell script `start-school.ps1`:
```powershell
wsl -d Ubuntu -e bash -c "cd '/mnt/c/Users/manu shaji/Documents/school' && sudo service docker start && docker compose up -d"
```

---

## Quick Reference

| Command | Purpose |
|---------|---------|
| `docker compose up -d` | Start all services |
| `docker compose down` | Stop all services |
| `docker compose logs -f` | View logs |
| `docker compose ps` | List services |
| `docker compose restart backend` | Restart backend |
| `docker volume ls` | List volumes |
| `docker system prune` | Clean up |
| `sudo service docker start` | Start Docker |

---

## Getting Help

- **Docker Logs**: `docker compose logs`
- **System Info**: `docker info`
- **Version**: `docker --version`
- **Compose Version**: `docker compose version`
