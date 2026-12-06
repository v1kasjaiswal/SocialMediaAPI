# <div align="center">**✨AUTH SERVICE✨**
</div>

#### <div align="center">***- Identity, JWT Authentication & Account Lifecycle Service 🔐***</div>

<div align="justify">

The **Auth Service** handles user registration, password hashing, sign-in, JWT access and refresh token management, email verification, and account deactivation/reactivation. It stores user and token records in MongoDB (`AuthDB`) and publishes domain events over RabbitMQ so other services (like `mail-service` and `profile-service`) stay in sync.

</div>

---

### **// Features ⚡**

- **User Registration & Sign-In**: Validates input with Joi and hashes passwords using `argon2id`.
- **Token Management**: Issues short-lived JWT access tokens (`15m`), opaque refresh tokens (`7d` with MongoDB TTL), and single-use guardian tokens (`10m`) for email/account links.
- **Email Verification**: Sends verification links via `mail-service` and creates user profiles via `profile-service` once verified.
- **Account Deactivation & Reactivation**: Supports token-confirmed account deactivation and automatic reactivation links when a deactivated user attempts to sign in.
- **Rate Limiting**: Dual-layer Redis rate limiting (`rate-limiter-flexible` + `express-rate-limit`).

---

### **// Project Structure 🗂️**

- **`src/server.js`**: Connects to MongoDB and RabbitMQ, subscribes to `account.deactivate`, and starts Express.
- **`src/routes/auth.routes.js` & `src/controllers/auth.controller.js`**: Auth endpoints and business logic.
- **`src/handlers/auth.event.handler.js`**: Consumes `account.deactivate` RabbitMQ events.
- **`src/models/` & `src/schemas/`**: Mongoose schemas and queries for `user`, `refreshtoken`, and `guardiantoken` in `AuthDB`.
- **`src/validators/`**: Joi validators for environment variables, registration, and sign-in payloads.
- **`src/utils/`**: Helpers for JWT generation (`jwt.util.js`), RabbitMQ (`amqp.util.js`), and logging (`logger.util.js`).
- **`src/middlewares/`**: Endpoint/global Redis rate limiters, request logger, and error handler.

---

### **// API Endpoints 🌐**

All routes are exposed directly under `/api/auth` and through the API Gateway under `/v1/auth`:

| Method | Endpoint | Description | Key Inputs |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user & send verification email | Body: `userName`, `userEmail`, `userPassword` |
| `POST` | `/api/auth/signin` | Sign in & receive access/refresh tokens | Body: `userEmail`, `userPassword` |
| `GET` | `/api/auth/verify-mail` | Verify email address using token | Query: `token` |
| `GET` | `/api/auth/resend-mail` | Resend verification email | Query: `email` |
| `GET` | `/api/auth/deactivate-account` | Confirm account deactivation | Query: `token` |
| `GET` | `/api/auth/reactivate-account` | Confirm account reactivation | Query: `token` |
| `GET` | `/api/auth/refreshtoken` | Rotate refresh & access tokens | Refresh token |
| `GET` | `/api/auth/signout` | Revoke active refresh token | Refresh token |
| `GET` | `/api/auth/all` | Fetch all registered users | — |

---

### **// RabbitMQ Events 🐇**

Uses the `api_events` topic exchange:

- **Consumes**:
  - `account.deactivate` → Generates a deactivation token and triggers a confirmation email.
- **Publishes**:
  - `mail.verify`, `mail.verified`, `mail.deactivate`, `mail.deactivated`, `mail.reactivate`, `mail.reactivated`
  - `profile.create`, `profile.deactivated`, `profile.reactivated`

---

### **// Tech Stack 🤖**

- **Express 5** & **MongoDB** (`mongoose`)
- **Security** (`argon2`, `jsonwebtoken`, `helmet`, `cors`)
- **Messaging & Cache** (`amqplib`, `ioredis`, `rate-limiter-flexible`, `express-rate-limit`, `rate-limit-redis`)
- **Validation & Logging** (`joi`, `winston`)

---

### **// Environment Variables ⚙️**

Create a `.env` file inside `auth-service/`:

```env
PORT=3001
NODE_ENV=DEVELOPMENT
DATABASE_URI=mongodb+srv://<user>:<password>@<cluster>/<db>
JWT_SECRET=your_jwt_secret
```

> **Note:** Redis (`redis:6379`) and RabbitMQ (`amqp://rabbitmq:5672`) connection targets are configured for Docker networking.

---

### **// Running the Service 🚀**

- **With Docker Compose** (from the root directory):
  ```bash
  docker compose up --build auth-service
  ```
- **Standalone (Development)**:
  ```bash
  cd auth-service
  npm install
  npm run dev
  ```

---

<div align="center">

[⬅️ Back to Main README](../README.md)

</div>
