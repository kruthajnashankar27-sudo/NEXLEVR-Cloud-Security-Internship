# Task 06 – Deploy a Full-Stack Cloud Application

## NEXLEVR Cloud Security Internship

### Project: Cloud Booking System

## 1. Project Overview

The Cloud Booking System is a full-stack cloud application that allows users to book appointments by selecting a service and appointment date.

The application integrates a responsive frontend, a serverless backend API, and a cloud-hosted PostgreSQL database.

## 2. Live Application

[Launch Cloud Booking System](https://cloud-booking-system.vercel.app/)

> This application is developed for educational purposes. Please use fictional information when testing.

## 3. Project Objectives

- Develop a functional full-stack web application.
- Deploy the application on a cloud platform.
- Connect the frontend to a backend API.
- Store appointment information in a cloud database.
- Manage API credentials using environment variables.
- Understand cloud deployment, debugging and security practices.

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Responsive user interface |
| JavaScript | Form handling and API communication |
| Node.js | Backend API development |
| Vercel | Cloud hosting and serverless functions |
| Supabase | Cloud database platform |
| PostgreSQL | Appointment data storage |
| GitHub | Version control and project documentation |

## 5. System Architecture

```mermaid
flowchart TD
    A[User] --> B[Frontend Booking Form]
    B -->|HTTPS POST Request| C[Vercel Backend API]
    C --> D[Server-side Input Validation]
    D --> E[Supabase REST API]
    E --> F[PostgreSQL Database]
    F --> E
    E --> C
    C -->|JSON Response| B
    B --> G[Booking Confirmation]
```

## 6. Application Features

- Responsive appointment booking interface.
- Full name and email input.
- Appointment date selection.
- Multiple service options.
- Server-side input validation.
- Cloud database integration.
- Successful booking confirmation.
- Error handling for unsuccessful requests.
- Server-side API credential management.

## 7. Database Structure

Database table: `appointments`

| Column | Data Type | Description |
|---|---|---|
| id | bigint | Unique appointment identifier |
| name | text | Customer name |
| email | text | Customer email address |
| appointment_date | date | Selected appointment date |
| service | text | Selected service |
| created_at | timestamp | Record creation time |

## 8. Cloud Security Measures

The following security practices were incorporated into the application:

- HTTPS communication.
- Server-side input validation.
- Email format validation.
- Input length restrictions.
- Restricted service selection.
- Environment variables for sensitive credentials.
- Separation of frontend and backend logic.
- Generic error messages displayed to users.
- Backend logging for troubleshooting.

Sensitive database credentials must remain on the server and must never be committed to GitHub.

Additional production security improvements include rate limiting, authentication, database access policy verification and regular credential rotation.

## 9. Environment Variables

The backend uses the following environment variables:

| Variable | Purpose |
|---|---|
| SUPABASE_URL | Supabase project URL |
| SUPABASE_SERVICE_ROLE_KEY | Server-side database API credential |

Actual secret values are not included in this repository.

## 10. Cloud Deployment

The application was deployed using Vercel by connecting the GitHub repository and configuring the Task 06 root directory and production environment variables.

### Deployment Screenshot

![Vercel Deployment](vercel-deployment.png)

## 11. Application Testing

A fictional appointment was submitted to verify communication between the frontend, backend and cloud database.

| Test Field | Test Value |
|---|---|
| Full Name | Test User |
| Email | test@example.com |
| Appointment Date | 2026-12-15 |
| Service | Cloud Security Review |

### Successful Booking

![Successful Booking](booking-success.png)

### Database Verification

![Supabase Database](supabase-database.png)

The appointment was successfully stored in the Supabase database, confirming end-to-end application functionality.

## 12. Challenges Faced and Solutions

| Challenge | Solution |
|---|---|
| Internal server error | Investigated backend runtime logs |
| ENOTFOUND connection error | Identified and resumed the paused Supabase project |
| HTTP 401 Unauthorized | Updated API credential configuration and backend integration |
| JavaScript syntax errors | Corrected backend code structure |
| Database insertion failure | Debugged API communication and configuration |

These challenges provided practical experience in troubleshooting cloud applications.

## 13. Project Structure

```text
Task-06-Deploy-Full-Stack-App/
├── api/
│   └── book.js
├── index.html
├── README.md
├── vercel-deployment.png
├── booking-success.png
└── supabase-database.png
```

## 14. Learning Outcomes

Through this project, I gained practical experience in:

- Full-stack web application development.
- Serverless cloud computing.
- REST API communication.
- PostgreSQL database integration.
- Cloud deployment using Vercel.
- Environment variable management.
- Cloud security fundamentals.
- Runtime error analysis and debugging.
- End-to-end application testing.

## 15. Conclusion

The Cloud Booking System was successfully developed, deployed and tested. The frontend, backend API and cloud database communicate successfully, demonstrating a functional full-stack cloud application.

## Project Status

- [x] Frontend development
- [x] Backend API development
- [x] Supabase database integration
- [x] Vercel cloud deployment
- [x] Environment variable configuration
- [x] End-to-end functional testing
- [x] Database verification
- [x] Project documentation

**Functional Status: Completed**

---

Developed as part of the NEXLEVR Cloud Security Internship – 2026.
