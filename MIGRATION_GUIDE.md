# Application Migration Guide

This guide explains how to move your entire School Website application (Code + Database + Uploaded Files) to a new system (e.g., another laptop, a Linux server, or a cloud VPS).

## 📋 Prerequisites on the New System

1.  **Docker & Docker Compose**: Must be installed.
    *   **Windows**: Install Docker Desktop.
    *   **Linux**: Install Docker Engine & Docker Compose plugin.
2.  **Git**: Recommended for moving code.

---

## 1. Transferring the Code

The best way to move the code is using **Git**.

### Option A: Using GitHub/GitLab (Recommended)
1.  **On Source Machine (Current PC)**:
    ```powershell
    cd "C:\Users\manu shaji\Documents\school"
    git init
    git add .
    git commit -m "Initial commit"
    # Create a repo on GitHub, then:
    git remote add origin <your-github-repo-url>
    git push -u origin master
    ```

2.  **On Target Machine**:
    ```bash
    git clone <your-github-repo-url> school-website
    cd school-website
    ```

### Option B: Manual Copy (Zip)
If you don't want to use Git, you can zip the folder.
**IMPORTANT**: Do NOT zip `node_modules`, `target`, or `.git` folders. They are huge and unnecessary.
1.  Delete `frontend/node_modules` and `backend/target` to save space.
2.  Zip the `school` folder.
3.  Copy to the new machine and unzip.

---

## 2. Backing Up Data (Source Machine)

Since your database and files live inside Docker volumes, you need to extract them.

### Step 1: Backup Database
Run this command to create a SQL dump of your data:
```powershell
docker exec -t school-postgres pg_dumpall -c -U postgres > full_backup.sql
```

### Step 2: Backup Uploaded Files
Copy the uploaded images/PDFs from the container to a local folder:
```powershell
docker cp school-backend:/app/uploads ./uploads_backup
```

### Step 3: Transfer Backups
Move `full_backup.sql` and the `uploads_backup` folder to your new machine (e.g., via USB, Google Drive, or SCP).

---

## 3. Setting Up on the New Machine

1.  **Navigate to project folder**:
    ```bash
    cd school-website
    ```

2.  **Create Environment File**:
    Create a `.env` file (since it's ignored by Git) with your secrets:
    ```properties
    DB_PASSWORD=your_secure_password
    JWT_SECRET=your_long_secret_key
    MAIL_PASSWORD=your_gmail_app_password
    ```

3.  **Start the Application**:
    This will create fresh, empty containers and volumes.
    ```bash
    docker-compose up -d --build
    ```

---

## 4. Restoring Data (Target Machine)

Now we overwrite the empty volumes with your backup data.

### Step 1: Restore Database
Wait for the containers to be healthy, then run:
```bash
# Windows PowerShell
cat full_backup.sql | docker exec -i school-postgres psql -U postgres

# Linux/Mac
cat full_backup.sql | docker exec -i school-postgres psql -U postgres
```

### Step 2: Restore Uploaded Files
Copy your backed-up files into the new backend container:
```bash
docker cp ./uploads_backup/. school-backend:/app/uploads/
```

### Step 3: Restart to Apply
```bash
docker-compose restart
```

## ✅ Verification
1.  Visit the site on the new machine (e.g., `http://localhost` or `http://<server-ip>`).
2.  Check if your **News** and **Gallery** items are present (Database check).
3.  Check if the **Images** load correctly (File storage check).

---

## ☁️ Linux Server Specifics (Optional)
If deploying to a Linux server (DigitalOcean, AWS, etc.):
1.  Ensure ports 80 and 443 are open in the firewall (`ufw allow 80`).
2.  You might want to set up a reverse proxy (Nginx/Traefik) with SSL (Let's Encrypt) in front of the docker container for HTTPS.
3.  The commands above work exactly the same in a Linux terminal.
