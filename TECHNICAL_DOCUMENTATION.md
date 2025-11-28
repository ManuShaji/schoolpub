# Little Angels High School Website - Technical Documentation

## 1. System Architecture

The application follows a modern 3-tier architecture using Docker for containerization.

```mermaid
graph TD
    User[User Browser] -->|HTTPS| Cloudflare[Cloudflare Tunnel]
    Cloudflare -->|HTTP| Nginx[Nginx Proxy]
    Nginx -->|Static Files| React[React Frontend]
    Nginx -->|API Requests| Spring[Spring Boot Backend]
    Spring -->|SQL| Postgres[PostgreSQL Database]
    Spring -->|Read/Write| FS[File System /app/uploads]
```

### Technology Stack
- **Frontend**: React.js (Vite), Tailwind CSS, Lucide React Icons
- **Backend**: Java Spring Boot, Spring Security (JWT), Spring Data JPA
- **Database**: PostgreSQL 15
- **Infrastructure**: Docker, Docker Compose, Nginx
- **External Services**: Cloudflare Tunnel (Public Access), Gmail SMTP (Emails)

---

## 2. Backend Documentation

The backend is a RESTful API built with Spring Boot.

### Core Components

#### Controllers (API Layer)
- **`AuthController`**: Handles login (`/api/auth/login`) and password reset flows.
- **`NewsController`**: CRUD operations for news and announcements.
- **`GalleryController`**: Manages image uploads and gallery retrieval.
- **`ClassReportController`**: Handles academic resources and PDF uploads.
- **`ResultController`**: Student result checking logic.
- **`FileController`**: Serves uploaded files from the local file system.

#### Services (Business Logic)
- **`FileStorageService`**: Handles file I/O operations. storage path is configured via `app.file.upload-dir`.
- **`CsvMarksService`**: Parses CSV files for bulk importing student results.
- **`PasswordResetService`**: Manages OTP generation, email sending, and token validation.

#### Security
- **`SecurityConfig`**: Configures CORS, disables CSRF (for stateless API), and defines public vs protected endpoints.
- **`JwtAuthenticationFilter`**: Intercepts requests to validate JWT tokens.
- **`JwtUtil`**: Utility for generating and parsing JSON Web Tokens.

### Configuration (`application.properties`)

| Property | Purpose |
|----------|---------|
| `spring.datasource.url` | Connection string for PostgreSQL container (`jdbc:postgresql://postgres:5432/...`) |
| `app.file.upload-dir` | **CRITICAL**: Must be set to `/app/uploads` to match Docker volume. |
| `jwt.expiration` | Token validity duration (default: 7 days). |
| `spring.mail.*` | SMTP settings for sending password reset emails. |

---

## 3. Frontend Documentation

The frontend is a Single Page Application (SPA) built with React and Vite.

### Key Pages
- **`HomePage.jsx`**: Landing page with school highlights, latest news, and gallery preview.
- **`ContactPage.jsx`**: Displays school location (Google Maps embed) and contact info.
- **`AdminLoginPage.jsx`**: Secure login for administrators.
- **`AdminDashboard.jsx`**: Protected route for managing content (News, Gallery, Results).
- **`ResultsPage.jsx`**: Allows students/parents to check exam results.

### Shared Components
- **`Navbar.jsx`**: Responsive navigation bar with mobile menu support.
- **`Footer.jsx`**: Site footer with quick links and contact details.
- **`ProtectedRoute.jsx`**: Higher-order component that checks for valid JWT token before rendering admin pages.

### Styling
- Uses **Tailwind CSS** for utility-first styling.
- Custom colors defined in `tailwind.config.js` (e.g., `school-blue`).
- **Lucide React** used for consistent iconography.

---

## 4. Database Schema

The application uses PostgreSQL with the following key entities:

### `users`
Stores administrator credentials.
- `id` (PK)
- `username` (Unique)
- `password` (BCrypt encoded)
- `email`

### `news`
Stores announcements.
- `id` (PK)
- `title`
- `content`
- `posted_date`

### `gallery_images`
Stores references to uploaded images.
- `id` (PK)
- `image_url` (Relative path to storage)
- `caption`
- `category`

### `class_reports`
Stores academic resources/PDFs.
- `id` (PK)
- `title`
- `file_url`
- `class_name`
- `type` (e.g., "SYLLABUS", "TIMETABLE")

### `password_reset_tokens`
Manages secure password reset flow.
- `id` (PK)
- `token` (OTP)
- `expiry_date`
- `user_id` (FK)

---

## 5. Deployment Guide

The application is designed to run via Docker Compose.

### Directory Structure
```
/school
├── backend/            # Spring Boot source
├── frontend/           # React source
├── docker-compose.yml  # Orchestration config
├── Dockerfile          # Backend build config
├── .env                # Environment variables (Secrets)
└── nginx/              # Web server config
```

### Docker Volumes
- **`school-uploads`**: Maps to `/app/uploads` in backend. Persists user uploads (images/PDFs).
- **`postgres-data`**: Maps to `/var/lib/postgresql/data`. Persists database records.

### Environment Variables
Create a `.env` file in the root directory:
```properties
DB_PASSWORD=secure_password
JWT_SECRET=long_random_string
MAIL_PASSWORD=gmail_app_password
```

### Common Commands

**Start/Update Application:**
```bash
docker-compose up -d --build
```

**View Logs:**
```bash
docker-compose logs -f backend
```

**Stop Application:**
```bash
docker-compose down
```

---

## 6. Development Workflow

1.  **Backend Changes**: Modify Java code in `backend/src`.
2.  **Frontend Changes**: Modify React code in `frontend/src`.
3.  **Apply Changes**: Run `docker-compose up -d --build`.
    - Docker will recompile the Java JAR.
    - Docker will rebuild the React static assets.

### Troubleshooting
- **File Uploads Failing**: Check if `app.file.upload-dir` matches the volume mount.
- **Database Connection Refused**: Ensure the `postgres` container is healthy (`docker ps`).
- **CORS Errors**: Verify `spring.web.cors.allowed-origins` includes your domain.
