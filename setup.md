# Little Angels High School - Setup Guide

## Prerequisites

Before running the application, make sure you have the following installed:

- **Java 17** or higher
- **Maven 3.6+**
- **Node.js 16+** and npm
- **PostgreSQL 12+**

## Database Setup

1. **Create PostgreSQL Database:**
   ```sql
   CREATE DATABASE littleangels_school;
   ```

2. **Update Database Configuration:**
   Edit `backend/src/main/resources/application.properties` and update:
   - `spring.datasource.username` (default: postgres)
   - `spring.datasource.password` (default: password)
   - `spring.datasource.url` (update if using different port)

## Cloudinary Setup (for Image Uploads)

1. **Sign up for Cloudinary:** https://cloudinary.com/
2. **Get your credentials** from the dashboard
3. **Update configuration** in `backend/src/main/resources/application.properties`:
   ```properties
   cloudinary.cloud-name=your-cloud-name
   cloudinary.api-key=your-api-key
   cloudinary.api-secret=your-api-secret
   ```

## Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   mvn clean install
   ```

3. **Run the application:**
   ```bash
   mvn spring-boot:run
   ```

The backend will start on `http://localhost:8080`

## Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

The frontend will start on `http://localhost:5173`

## Default Admin Credentials

When the application starts for the first time, it will automatically create an admin user:

- **Username:** admin
- **Password:** admin123

## API Endpoints

### Public Endpoints
- `GET /api/news` - Get all news articles
- `GET /api/news/latest` - Get latest 5 news articles
- `GET /api/gallery` - Get all gallery images
- `GET /api/gallery/latest` - Get latest 6 gallery images
- `GET /api/gallery/event/{eventTag}` - Get images by event tag

### Admin Endpoints (Protected)
- `POST /api/auth/login` - Admin login
- `POST /api/news` - Create news article
- `PUT /api/news/{id}` - Update news article
- `DELETE /api/news/{id}` - Delete news article
- `POST /api/gallery/upload` - Upload gallery image
- `DELETE /api/gallery/{id}` - Delete gallery image

## Features

### Public Pages
- **Home Page:** Landing page with hero section and latest updates
- **About Us:** School history, mission, and Principal's message
- **News & Announcements:** Chronological news listing
- **Photo Gallery:** Filterable photo grid from school events
- **Contact Us:** School information with embedded Google Map

### Admin Features
- **Secure Login:** JWT-based authentication
- **News Management:** Create, edit, delete news articles
- **Gallery Management:** Upload and manage school event photos
- **Responsive Dashboard:** Modern admin interface

## Troubleshooting

### Common Issues

1. **Database Connection Error:**
   - Ensure PostgreSQL is running
   - Check database credentials in `application.properties`
   - Verify database exists

2. **CORS Error:**
   - Backend CORS is configured for `http://localhost:5173`
   - If using different port, update CORS configuration

3. **Image Upload Issues:**
   - Verify Cloudinary credentials
   - Check file size limits
   - Ensure proper file format (images only)

4. **JWT Token Issues:**
   - Check JWT secret in `application.properties`
   - Ensure token is being sent in Authorization header

### Logs

- Backend logs: Check console output when running `mvn spring-boot:run`
- Frontend logs: Check browser console for any JavaScript errors

## Production Deployment

For production deployment:

1. **Build the frontend:**
   ```bash
   cd frontend
   npm run build
   ```

2. **Build the backend:**
   ```bash
   cd backend
   mvn clean package
   ```

3. **Update production configuration:**
   - Set `spring.profiles.active=prod`
   - Configure production database
   - Update CORS origins
   - Set secure JWT secret

4. **Deploy:**
   - Frontend: Deploy `frontend/dist` to web server
   - Backend: Run the generated JAR file

## Support

For any issues or questions, please refer to the project documentation or create an issue in the repository. 