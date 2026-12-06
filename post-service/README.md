# <div align="center">**✨POST SERVICE✨**
</div>

#### <div align="center">***- Post CRUD, Privacy, Redis Caching & Event Publishing 📝***</div>

<div align="justify">

The **Post Service** manages creating, reading, updating, and deleting user posts in MongoDB (`PostDB`). It supports `Public` and `Private` visibility, caches responses in Redis for fast reads, publishes post lifecycle events to RabbitMQ (for `search-service` and `media-service`), and hides posts automatically when a user's profile is deactivated.

</div>

---

### **// Features ⚡**

- **Post CRUD**: Create, paginate, fetch by ID, edit, and delete posts with ownership validation.
- **Privacy & Deactivation Visibility**: Restricts `Private` posts to their owner and hides posts of deactivated accounts (`userIsDeactivated`).
- **Redis Caching**: Caches individual posts (`3600s` TTL) and paginated lists (`300s` TTL) and invalidates cache on create/update/delete.
- **Event Sync**: Emits `post.created`, `post.updated`, and `post.deleted` events and listens to `profile.deactivated` / `profile.reactivated`.
- **Input Validation**: Validates post descriptions, media arrays, privacy (`Public` / `Private`), and hashtags using Joi.

---

### **// Project Structure 🗂️**

- **`src/server.js`**: Connects MongoDB, Redis, and RabbitMQ, subscribes to profile deactivation events, and mounts `/api/post`.
- **`src/routes/post.routes.js` & `src/controllers/post.controller.js`**: HTTP routes, Redis cache read/invalidation, and RabbitMQ event publishing.
- **`src/handlers/post.event.handler.js`**: Updates `userIsDeactivated` on user posts when profiles are deactivated/reactivated.
- **`src/models/post.model.js` & `src/schemas/post.schema.js`**: Mongoose schema and DB operations in `PostDB`.
- **`src/validators/`**: Joi schemas for environment variables and post payloads.
- **`src/middlewares/`**: `auth.middleware.js` (`x-user-id`), Redis rate limiters, request logger, and error handler.

---

### **// API Endpoints 🌐**

All routes require the `x-user-id` header (set automatically by the API Gateway from the user's JWT) and are accessible via `/v1/post/*`:

| Method | Endpoint | Description | Inputs |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/post/createpost` | Create a new post | Body: `postDescription`, `postMedia`, `postPrivacy`, `postHashTags` |
| `GET` | `/api/post/all` | Fetch paginated posts for the signed-in user | Query: `page`, `limit`, `sortBy`, `order` (`asc`/`desc`) |
| `GET` | `/api/post/id/:postId` | Fetch a single post by ID | Param: `postId` |
| `PATCH` | `/api/post/id/:postId` | Update post (owner only) | Param: `postId`, Body: `postDescription`, `postPrivacy`, `postHashTags` |
| `DELETE` | `/api/post/id/:postId` | Delete post & notify media/search services | Param: `postId` |

---

### **// RabbitMQ Events 🐇**

Uses the `api_events` topic exchange:

- **Consumes**:
  - `profile.deactivated` → Marks all posts by `userId` as `userIsDeactivated: true`.
  - `profile.reactivated` → Marks all posts by `userId` as `userIsDeactivated: false`.
- **Publishes**:
  - `post.created` → `{ userId, postId, postDescription, postHashTags, postPrivacy }`
  - `post.updated` → `{ postId, postDescription, postPrivacy, postHashTags }`
  - `post.deleted` → `{ postId, userId, mediaIds }` and `{ postId }`

---

### **// Tech Stack 🤖**

- **Express 5** & **MongoDB** (`mongoose`)
- **Caching & Rate Limiting** (`ioredis`, `express-rate-limit`, `rate-limit-redis`, `rate-limiter-flexible`)
- **Messaging** (`amqplib`)
- **Validation & Security** (`joi`, `helmet`, `cors`, `winston`)

---

### **// Environment Variables ⚙️**

Create a `.env` file inside `post-service/`:

```env
PORT=3002
NODE_ENV=DEVELOPMENT
DATABASE_URI=mongodb+srv://<user>:<password>@<cluster>/<db>
```

> **Note:** Redis (`redis:6379`) and RabbitMQ (`amqp://rabbitmq:5672`) connection targets are configured for Docker networking.

---

### **// Running the Service 🚀**

- **With Docker Compose** (from the root directory):
  ```bash
  docker compose up --build post-service
  ```
- **Standalone (Development)**:
  ```bash
  cd post-service
  npm install
  npm run dev
  ```

---

<div align="center">

[⬅️ Back to Main README](../README.md)

</div>
