# Nexus Student Management API

A RESTful Student Management API built with Node.js, Express.js, PostgreSQL, and Prisma ORM. The API provides secure authentication, role-based authorization, student management, data validation, filtering, and statistics.

## Features

- User registration and login
- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control (Admin and User)
- Create, read, update, and delete students
- Search and filter students
- Student statistics
- Input validation using Zod
- Centralized error handling
- PostgreSQL database integration using Prisma ORM

## Technologies Used

- Node.js
- Express.js
- PostgreSQL
- Prisma ORM
- JSON Web Tokens (JWT)
- bcrypt
- Zod
- Postman

## Project Structure

```text
nexus-student-management-prisma-api/
├── config/
├── controllers/
├── middleware/
├── prisma/
│   ├── migrations/
│   └── seed.js
├── routes/
├── services/
├── utils/
├── validators/
├── generated/
├── server.js
├── prisma7.config.ts
├── package.json
├── .env.example
└── README.md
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

### 4. Configure environment variables

Create a `.env` file in the project root using `.env.example` as a reference.

Configure your PostgreSQL database connection, JWT secret, and admin credentials.

### 5. Set up the database

Run the Prisma migrations:

```bash
npx prisma migrate dev --config prisma7.config.ts
```

### 6. Generate Prisma Client

```bash
npx prisma generate --config prisma7.config.ts
```

### 7. Create the administrator account

```bash
npx prisma db seed --config prisma7.config.ts
```

### 8. Start the development server

```bash
npm run dev
```

The API runs at:

`http://localhost:5000`

## API Endpoints

### Authentication

| Method | Endpoint           | Description     |
| ------ | ------------------ | --------------- |
| POST   | /api/auth/register | Register a user |
| POST   | /api/auth/login    | Login           |
| POST   | /api/auth/logout   | Logout          |

### Students

All student routes require authentication.

| Method | Endpoint            | Access     | Description              |
| ------ | ------------------- | ---------- | ------------------------ |
| GET    | /api/students       | Admin/User | Get all students         |
| GET    | /api/students/:id   | Admin/User | Get student by ID        |
| POST   | /api/students       | Admin      | Create student           |
| PUT    | /api/students/:id   | Admin      | Update student           |
| PATCH  | /api/students/:id   | Admin      | Partially update student |
| DELETE | /api/students/:id   | Admin      | Delete student           |
| GET    | /api/students/stats | Admin      | Get student statistics   |

## Search and Filtering

The student endpoint supports query parameters:

- `name`
- `course`
- `status`
- `minGpa`

Example:

```text
GET /api/students?course=Software&status=active&minGpa=3.0
```

Multiple filters can be combined.

## Authentication

Protected endpoints require a JWT access token.

Include the token in the Authorization header:

```text
Authorization: Bearer YOUR_TOKEN
```

## Student Data Fields

- `name`
- `email`
- `age`
- `course`
- `gpa`
- `status`

GPA must be between 0 and 4, and status must be either `active` or `inactive`.

## Error Handling

The API provides appropriate HTTP status codes, including:

- 200 – OK
- 201 – Created
- 400 – Bad Request
- 401 – Unauthorized
- 403 – Forbidden
- 404 – Not Found
- 409 – Conflict
- 500 – Internal Server Error

## Testing

API endpoints were tested using Postman, including authentication, student CRUD operations, filtering, statistics, authorization, and validation.

## Author

**Eleni Gebremedhin**

GitHub: https://github.com/EleniGebremedhin
