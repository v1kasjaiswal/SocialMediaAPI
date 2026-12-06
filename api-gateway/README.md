# <div align="center">**✨API GATEWAY✨**
</div>

#### <div align="center">***- Single Entry Point & Reverse Proxy for SocialMediaAPI 🚪***</div>

<div align="justify">

The **API Gateway** is the front door for all client requests in SocialMediaAPI. Built with Express 5 and `express-http-proxy`, it handles request logging, Redis-backed rate limiting, JWT authentication, path rewriting (`/v1/*` to `/api/*`), and proxies traffic to the appropriate downstream microservice.

</div>

---

### **// Features ⚡**

- **Centralized Routing**: Routes `/v1/auth`, `/v1/post`, `/v1/media`, `/v1/search`, and `/v1/profile` to their respective microservices.
- **JWT Verification**: Validates `Bearer` tokens on protected routes and forwards the authenticated user's ID in the `x-user-id` header.
- **Rate Limiting**: Redis-backed rate limiting (`500` requests per minute per IP) via `express-rate-limit` and `rate-limit-redis`.
- **Security & Logging**: Applies `helmet`, `cors`, and structured request/error logging with Winston.
- **Multipart Stream Support**: Preserves `multipart/form-data` streams (`parseReqBody: false`) when forwarding file uploads to `media-service`.

---

### **// Project Structure 🗂️**

- **`src/server.js`**: Entry point setting up global middlewares, rate limiter, and proxy routes.
- **`src/middlewares/auth.middleware.js`**: Verifies JWT `Bearer` tokens and populates `req.userInfo`.
- **`src/middlewares/*proxy.middleware.js`**: Service-specific proxy options and `x-user-id` header forwarding.
- **`src/middlewares/endpoint.middleware.js`**: Redis-backed API gateway rate limiter.
- **`src/middlewares/logger.middleware.js` & `error.middleware.js`**: Request logging and global error handling.
- **`src/utils/proxy.options.util.js`**: Shared path rewriting (`/v1` → `/api`) and proxy error handler.
- **`src/validators/creds.validator.js`**: Joi validation for required environment variables.

---

### **// Route Mapping 🔀**

| Gateway Path | Target Service | Upstream Path | Auth Required |
| :--- | :--- | :--- | :--- |
| `/v1/auth/*` | `auth-service` | `/api/auth/*` | No (Public) |
| `/v1/post/*` | `post-service` | `/api/post/*` | Yes (JWT) |
| `/v1/media/*` | `media-service` | `/api/media/*` | Yes (JWT) |
| `/v1/search/*` | `search-service` | `/api/search/*` | Yes (JWT) |
| `/v1/profile/*` | `profile-service` | `/api/profile/*` | Yes (JWT) |

---

### **// Tech Stack 🤖**

- **Express 5** (`express`, `express-http-proxy`)
- **JWT** (`jsonwebtoken`)
- **Redis** (`ioredis`, `express-rate-limit`, `rate-limit-redis`)
- **Validation & Security** (`joi`, `helmet`, `cors`, `winston`)

---

### **// Environment Variables ⚙️**

Create a `.env` file inside `api-gateway/`:

```env
PORT=3000
NODE_ENV=DEVELOPMENT
JWT_SECRET=your_jwt_secret

AUTH_SERVICE_URL=http://auth-service:3001
POST_SERVICE_URL=http://post-service:3002
MEDIA_SERVICE_URL=http://media-service:3003
SEARCH_SERVICE_URL=http://search-service:3005
PROFILE_SERVICE_URL=http://profile-service:3006
```

> **Note:** Redis rate limiting connects to `redis:6379` by default.

---

### **// Running the Service 🚀**

- **With Docker Compose** (recommended, from the root directory):
  ```bash
  docker compose up --build api-gateway
  ```
- **Standalone (Development)**:
  ```bash
  cd api-gateway
  npm install
  npm run dev
  ```

---

<div align="center">

[⬅️ Back to Main README](../README.md)

</div>
