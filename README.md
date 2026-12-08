# Nexus Student Management API

A secure, database-driven Student Management REST API built with Node.js, Express.js, PostgreSQL, and Prisma ORM. The application provides user authentication, JWT-based authorization, student management, search and filtering, and administrative statistics.

## Features

- User registration and login
- JWT-based authentication
- Password hashing using bcrypt
- Role-based authorization (Admin and User)
- Create, read, update, and delete students
- Search students by name
- Filter students by course, status, and minimum GPA
- Combined search and filtering
- Student statistics for administrators
- Input validation using Zod
- Centralized error handling
- PostgreSQL database integration using Prisma ORM
- Database migrations and administrator seeding

## Technologies Used

- Node.js
- Express.js
- PostgreSQL
- Prisma ORM
- JSON Web Tokens (JWT)
- bcrypt
- dotenv
- Zod
- Postman
- Git and GitHub

## Requirements

Before running this project, install:

- Node.js and npm
- PostgreSQL
- Git
- Postman (for API testing)

## Project Structure

```text
nexus-student-management-prisma-api/
├── config/
│   └── prisma.js
├── controllers/
│   ├── authController.js
│   └── studentController.js
├── middleware/
│   ├── authMiddleware.js
│   ├── errorHandler.js
│   ├── logger.js
│   ├── notFound.js
│   ├── roleMiddleware.js
│   ├── validateAuth.js
│   └── validateStudent.js
├── prisma/
│   ├── migrations/
│   ├── schema.prisma
│   └── seed.js
├── routes/
│   ├── authRoutes.js
│   └── studentRoutes.js
├── services/
│   ├── authService.js
│   └── studentService.js
├── utils/
│   ├── generateToken.js
│   └── hashPassword.js
├── validators/
│   ├── authValidator.js
│   └── studentValidator.js
├── .env.example
├── .gitignore
├── package.json
├── prisma7.config.ts
└── server.js
```

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/EleniGebremedhin/nexus-student-management-prisma-api.git
```

### 2. Navigate to the project directory

```bash
cd nexus-student-management-prisma-api
```

### 3. Install dependencies

```bash
npm install
```

## PostgreSQL Setup

1. Open PostgreSQL using pgAdmin or your preferred PostgreSQL tool.
2. Create a database named:

```text
student_management_db
```

3. Make sure PostgreSQL is running.
4. Use your database credentials when configuring the connection string.

## Environment Variables

Create a `.env` file in the root directory of the project.

Use `.env.example` as a reference and configure the following variables:

```env
PORT=5000
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/student_management_db"
JWT_SECRET="your_secret_key"
JWT_EXPIRES_IN="1d"
ADMIN_NAME="System Administrator"
ADMIN_EMAIL="admin@example.com"
ADMIN_PASSWORD="your_admin_password"
```

Replace the database username, password, and secret values with your own configuration.

**Important:** Never commit or upload your `.env` file to GitHub. It is excluded through `.gitignore`.

## Prisma Setup

### 1. Run database migrations

```bash
npx prisma migrate dev --config prisma7.config.ts
```

### 2. Generate Prisma Client

```bash
npx prisma generate --config prisma7.config.ts
```

### 3. Create the administrator account

```bash
npx prisma db seed --config prisma7.config.ts
```

The seed script creates an administrator account using the environment variables configured in `.env`.

## Running the Application

Start the development server:

```bash
npm run dev
```

Or start the application normally:

```bash
npm start
```

The API runs at:

```text
http://localhost:5000
```

## API Endpoints

### Authentication

| Method | Endpoint             | Access        | Description         |
| ------ | -------------------- | ------------- | ------------------- |
| POST   | `/api/auth/register` | Public        | Register a new user |
| POST   | `/api/auth/login`    | Public        | Log in              |
| GET    | `/api/auth/me`       | Authenticated | Get current user    |
| POST   | `/api/auth/logout`   | Authenticated | Log out             |

### Student Management

All student endpoints require authentication.

| Method | Endpoint              | Access     | Description                |
| ------ | --------------------- | ---------- | -------------------------- |
| GET    | `/api/students`       | Admin/User | Get all students           |
| GET    | `/api/students/:id`   | Admin/User | Get student by ID          |
| POST   | `/api/students`       | Admin      | Create a student           |
| PUT    | `/api/students/:id`   | Admin      | Update a student           |
| PATCH  | `/api/students/:id`   | Admin      | Partially update a student |
| DELETE | `/api/students/:id`   | Admin      | Delete a student           |
| GET    | `/api/students/stats` | Admin      | View student statistics    |

## Authentication and Authorization

### Register

Send a POST request to:

```text
/api/auth/register
```

Example request body:

```json
{
  "name": "Amina Hassan",
  "email": "amina@example.com",
  "password": "Password123"
}
```

Registration creates a regular user account. Passwords are hashed using bcrypt.

### Login

Send a POST request to:

```text
/api/auth/login
```

Example request body:

```json
{
  "email": "amina@example.com",
  "password": "Password123"
}
```

A successful login returns a JWT token and user information.

### Access Protected Endpoints

Include the token in the Authorization header:

```text
Authorization: Bearer YOUR_TOKEN
```

In Postman, select the **Bearer Token** authorization type and paste your token.

### User Roles

**Admin**

- Create students
- View students
- Update students
- Delete students
- View student statistics

**Regular User**

- View all students
- View individual students
- Search students
- Filter students

Regular users cannot access administrator-only endpoints.

## Student Data Fields

Each student contains:

| Field     | Description               |
| --------- | ------------------------- |
| id        | Unique student identifier |
| name      | Student name              |
| email     | Student email             |
| age       | Student age               |
| course    | Student course            |
| gpa       | Student GPA (0–4)         |
| status    | `active` or `inactive`    |
| createdAt | Record creation timestamp |
| updatedAt | Last update timestamp     |

## Search and Filtering

The API supports the following query parameters:

| Parameter | Description                         |
| --------- | ----------------------------------- |
| `name`    | Search students by name             |
| `course`  | Filter by course                    |
| `status`  | Filter by active or inactive status |
| `minGpa`  | Filter by minimum GPA               |

Examples:

Search by name:

```text
GET /api/students?name=Amina
```

Filter by course:

```text
GET /api/students?course=Software
```

Filter by status:

```text
GET /api/students?status=active
```

Filter by minimum GPA:

```text
GET /api/students?minGpa=3.0
```

Combine multiple filters:

```text
GET /api/students?course=Software&status=active&minGpa=3.0
```

## Student Statistics

Administrators can access:

```text
GET /api/students/stats
```

The endpoint calculates:

- Total number of students
- Number of active students
- Number of inactive students
- Average GPA
- Number of students per course

Statistics are calculated using Prisma database aggregation and grouping operations.

## Error Handling

The API uses centralized error handling and appropriate HTTP status codes.

| Status Code | Description                        |
| ----------- | ---------------------------------- |
| 200         | Successful request                 |
| 201         | Resource created                   |
| 400         | Invalid request data               |
| 401         | Authentication required or invalid |
| 403         | Insufficient permissions           |
| 404         | Resource or route not found        |
| 409         | Duplicate resource                 |
| 500         | Internal server error              |

## Testing with Postman

The API can be tested using Postman.

Recommended testing steps:

1. Register a regular user.
2. Log in and obtain an authentication token.
3. Use the token to access protected endpoints.
4. Test requests without a token.
5. Test administrator-only endpoints using a regular user token.
6. Log in using the seeded administrator account.
7. Test student creation, retrieval, updating, and deletion.
8. Test search and filtering.
9. Test student statistics.
10. Test invalid input and duplicate registration.
11. Test invalid or expired authentication tokens.
12. Test requests to nonexistent routes.

## Security

The application implements:

- Password hashing with bcrypt
- JWT authentication
- Role-based authorization
- Protected routes
- Input validation
- Environment variable configuration
- Duplicate user email prevention
- Centralized error handling
- Protection against unauthorized administrative operations

## Author

**Eleni Gebremedhin**

GitHub: [EleniGebremedhin](https://github.com/EleniGebremedhin)
