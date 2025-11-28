# Little Angels High School - Website

A full-stack web application for Little Angels High School located in Ongole, Andhra Pradesh.

## Technology Stack

- **Frontend:** React with Vite, React Router, Axios, Tailwind CSS
- **Backend:** Java Spring Boot with Maven
- **Database:** PostgreSQL with Spring Data JPA
- **Security:** Spring Security with JWT authentication
- **Image Storage:** Cloudinary for gallery images

## Project Structure

```
school-website/
├── frontend/          # React application
├── backend/           # Spring Boot application
└── README.md
```

## Features

### Public Pages
- **Home Page:** Landing page with hero section and latest updates
- **About Us:** School history, mission, and Principal's message
- **News & Announcements:** Chronological news listing
- **Photo Gallery:** Filterable photo grid from school events
- **Contact Us:** School information with embedded Google Map

### Admin Features
- **Admin Login:** Secure authentication system
- **News Management:** Create, read, update, delete news articles
- **Gallery Management:** Upload and manage school event photos

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- Java 17 or higher
- Maven 3.6+
- PostgreSQL 12+

### Backend Setup
1. Navigate to the backend directory
2. Configure `application.properties` with your database credentials
3. Run: `mvn spring-boot:run`

### Frontend Setup
1. Navigate to the frontend directory
2. Install dependencies: `npm install`
3. Start development server: `npm run dev`

## API Endpoints

### Public Endpoints
- `GET /api/news` - Get all news articles
- `GET /api/gallery` - Get all gallery images

### Admin Endpoints (Protected)
- `POST /api/auth/login` - Admin login
- `POST /api/news` - Create news article
- `DELETE /api/news/{id}` - Delete news article
- `POST /api/gallery/upload` - Upload gallery image
- `DELETE /api/gallery/{id}` - Delete gallery image

## Security

- JWT-based authentication for admin access
- BCrypt password hashing
- Protected admin endpoints
- CORS configuration for frontend integration 