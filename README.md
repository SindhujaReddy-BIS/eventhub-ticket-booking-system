# EventHub – Online Ticket Booking System

A full-stack event ticket booking application built using **Java Spring Boot, React, and PostgreSQL**. EventHub allows customers to explore events, book tickets, and manage their bookings. Administrators can manage events and customer bookings.

## Features

### Customer
- User registration and login.
- JWT-based authentication.
- Browse available events.
- View event details.
- Book event tickets.
- View personal bookings.
- Cancel bookings.

### Administrator
- Admin authentication.
- Create, update, and delete events.
- View all bookings.
- Cancel customer bookings.
- Manage event availability.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, Bootstrap |
| Backend | Java, Spring Boot |
| Security | Spring Security, JWT |
| Database | PostgreSQL |
| ORM | Spring Data JPA, Hibernate |
| Build Tool | Maven |
| API Communication | Axios |
| Version Control | Git, GitHub |

## Project Structure

```text
eventhub-backend/
├── src/
│   ├── main/
│   │   ├── java/com/eventhub/
│   │   │   ├── config/
│   │   │   ├── controller/
│   │   │   ├── dto/
│   │   │   ├── entity/
│   │   │   ├── exception/
│   │   │   ├── repository/
│   │   │   ├── security/
│   │   │   └── service/
│   │   └── resources/
│   └── test/
├── eventhub-frontend/
│   └── src/
│       ├── pages/
│       └── services/
├── screenshots/
├── pom.xml
└── README.md
```

## Application Screenshots

### Events Homepage
![Events Homepage](screenshots/home.png)

### Login
![Login Page](screenshots/login.png)

### Registration
![Register Page](screenshots/register.png)

### Event Details
![Event Details](screenshots/event-details.png)

### My Bookings
![My Bookings](screenshots/my-bookings.png)

### Admin Dashboard
![Admin Dashboard](screenshots/admin-dashboard.png)

### Admin Booking Management
![Admin Bookings](screenshots/admin-bookings.png)

## Run Locally

### Prerequisites
- Java 21 or newer
- Node.js and npm
- PostgreSQL
- Git

### 1. Clone the repository

```bash
git clone https://github.com/SindhujaReddy-BIS/eventhub-ticket-booking-system.git
cd eventhub-ticket-booking-system
```

### 2. Configure PostgreSQL

Create a database named:

```sql
CREATE DATABASE eventhub_db;
```

Configure the database environment variables:

```text
DB_URL=jdbc:postgresql://localhost:5433/eventhub_db
DB_USERNAME=postgres
DB_PASSWORD=your_database_password
JWT_SECRET=your_secure_jwt_secret
```

### 3. Run the Spring Boot backend

In the project root:

```powershell
.\mvnw.cmd spring-boot:run
```

Backend URL: `http://localhost:8086`

### 4. Run the React frontend

Open another terminal:

```powershell
cd eventhub-frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## Security

- JWT-based authentication.
- Role-based authorization for customers and administrators.
- Password hashing.
- Database credentials and JWT secrets configured through environment variables.

## Future Enhancements

- Online payment gateway integration.
- Email booking confirmations.
- Cloud deployment.
- Event search and filtering.

## Author

**Sindhuja Reddy**

GitHub: [SindhujaReddy-BIS](https://github.com/SindhujaReddy-BIS)

---

If you find this project useful, feel free to explore the repository and share your feedback.
