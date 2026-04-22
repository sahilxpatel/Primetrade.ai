# Primetrade.ai Backend Developer Internship Assignment

A full-stack task management application built to demonstrate backend engineering skills: modular API design, JWT authentication, role-based access control, validation, documentation, and a simple frontend to exercise the API. It satisfies all core requirements, including a Scalable REST API with Authentication, Role-Based Access Control (RBAC), CRUD operations, and a supportive frontend UI.

## 🌐 Live Demo

- **Frontend (UI):** [https://primetrade-ai-7vrz.vercel.app](https://primetrade-ai-7vrz.vercel.app)
- **Backend (API):** [https://primetrade-ai-a703.onrender.com/api/v1](https://primetrade-ai-a703.onrender.com/api/v1)
- **Swagger Documentation:** [https://primetrade-ai-a703.onrender.com/api/v1/docs](https://primetrade-ai-a703.onrender.com/api/v1/docs)

### 🏆 Evaluation Criteria Checklist

- [x] **API Design**: Strict REST principles, modular controller-service-route architecture, API versioning (`/api/v1`), structured error handling, and correct HTTP status codes.
- [x] **Database Schema Design**: Relational PostgreSQL schema using Prisma ORM. Implements a one-to-many relationship between `User` and `Task`.
- [x] **Security Practices**: Password hashing with `bcrypt`, secure `JWT` handling, middleware-based RBAC, input validation/sanitization via `Zod`, Helmet for HTTP headers, and API rate limiting.
- [x] **Functional Frontend Integration**: Next.js (App Router) frontend with Registration, Login, and a protected Dashboard for Task CRUD operations.
- [x] **Scalability & Deployment Readiness**: Stateless API design, layered architecture ready for microservices.

---

## 💻 Tech Stack

### Backend (Primary Focus)

- **Runtime:** Node.js, Express.js (TypeScript)
- **Database:** PostgreSQL, Prisma ORM
- **Security:** JWT, bcrypt, Helmet, express-rate-limit, cors
- **Validation:** Zod
- **Documentation:** Swagger UI

### Frontend (Supportive)

- **Framework:** Next.js 14 (App Router), React, TypeScript
- **HTTP Client:** Axios (with auth interceptors)
- **Styling:** Vanilla CSS

---

## 🚀 How to Run the Project locally

**Prerequisites:** PostgreSQL running locally on port `5432` with username `postgres`, password `postgres`, and an empty database named `task_management`.

**1. Start Backend:**

```bash
cd backend
npm install
npx prisma migrate dev --name init # Creates tables and syncs schema
npx prisma generate
npm run dev
```

**2. Start Frontend:**

```bash
cd frontend
npm install
npm run dev
```

---

## 📖 API Documentation

The backend includes a fully interactive **Swagger UI** for testing APIs without the frontend.

- **Swagger URL:** [http://localhost:5000/api/v1/docs](http://localhost:5000/api/v1/docs)

### Core Endpoints Summary:

**Auth:**

- `POST /api/v1/auth/register` - Register a new user
- `POST /api/v1/auth/login` - Authenticate and receive JWT

**Users:**

- `GET /api/v1/users/me` - Get current user profile
- `GET /api/v1/users` - Get all users (**ADMIN only**)

**Tasks (CRUD):**

- `POST /api/v1/tasks` - Create a task
- `GET /api/v1/tasks` - List tasks (Supports pagination & search: `?page=1&limit=10&search=keyword`)
- `GET /api/v1/tasks/:id` - Get specific task
- `PUT /api/v1/tasks/:id` - Update a task
- `DELETE /api/v1/tasks/:id` - Delete a task

---

## 🔒 Security & Role-Based Access Control (RBAC)

Two roles are implemented:

1. **USER**: Can create, read, update, and delete _only their own tasks_.
2. **ADMIN**: Can manage all tasks and view all users in the system.

- **Authentication Middleware**: Verifies JWT validity in the `Authorization` header.
- **Authorization Middleware**: Ensures the user has the required role (e.g., `ADMIN`) to access specific endpoints.
- **Input Sanitization**: `Zod` schemas rigorously type-check and sanitize request bodies (`req.body`), queries (`req.query`), and parameters (`req.params`), returning standard 400 Bad Request formatting on failure.

---

## 📈 Scalability & Architecture Note

This project is built with scalability in mind from Day 1.

**Current Architecture (Monolithic but Modular):**
The backend uses a layered architecture (`Routes` -> `Controllers` -> `Services`). Business logic is completely isolated in the Service layer, which keeps controllers thin, avoids tightly coupling the database to HTTP layers, and makes unit testing straightforward.

**Future Scalability Improvements:**

1. **Microservices:** The modular structure allows easily splitting the `Auth` module and the `Task` module into independent microservices if traffic scales and team sizes grow.
2. **Caching:** For heavy read endpoints (like paginated task listings or user profiles), **Redis** could be introduced to cache database queries and reduce PostgreSQL load.
3. **Load Balancing & Statelessness:** The API is strictly stateless (JWTs are used instead of server-side sessions). This allows deploying multiple backend instances behind a load balancer (like NGINX or AWS ALB) and horizontally scaling without worrying about session affinity.
4. **Message Queues:** For future features like email notifications upon task creation, a message broker like RabbitMQ or Kafka could be integrated to handle these processes asynchronously via background workers, preventing the main event loop from blocking.

---

## 🗄️ Database Schema

Implemented using Prisma (`backend/prisma/schema.prisma`):

```prisma
model User {
  id        String   @id @default(uuid())
  name      String   @default("User")
  email     String   @unique
  password  String
  role      Role     @default(USER)
  createdAt DateTime @default(now())
  tasks     Task[]
}

model Task {
  id          String   @id @default(uuid())
  title       String
  description String?
  userId      String
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@index([userId])
  @@index([title])
}

enum Role {
  USER
  ADMIN
}
```

_Note: Database indexes (`@@index`) are intentionally added on the `userId` and `title` fields to optimize SQL query performance when filtering user-specific tasks or performing search queries._
