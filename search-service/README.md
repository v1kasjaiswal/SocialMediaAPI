# <div align="center">**✨SEARCH SERVICE✨**
</div>

#### <div align="center">***- Typo-Tolerant Post & Profile Search with Typesense 🔍***</div>

<div align="justify">

The **Search Service** powers fast, typo-tolerant full-text search across posts and user profiles using **Typesense**. It stays synchronized in real time by consuming post and profile events from RabbitMQ and checks Redis (`deactivated:userIds`) to exclude posts from deactivated accounts.

</div>

---

### **// Features ⚡**

- **Full-Text Post Search**: Searches `postDescription` and `postHashTags` (weighted `2:1`, prefix matching, `typo_tokens_threshold: 3`) filtered to `Public` posts sorted by `createdAt:desc`.
- **Full-Text Profile Search**: Searches `userName` and `userRealName` (weighted `1:2`, prefix matching, `typo_tokens_threshold: 3`) excluding deactivated profiles.
- **Deactivated User Filtering**: Filters post search results against the Redis `deactivated:userIds` set and returns up to `10` results.
- **Real-Time Index Sync**: Consumes 7 RabbitMQ events to create, update, delete, deactivate, and reactivate Typesense documents.

---

### **// Project Structure 🗂️**

- **`src/server.js`**: Connects to RabbitMQ, subscribes to 7 search sync events, and mounts `/api/search`.
- **`src/config/typesense.config.js`**: Initializes the Typesense client (`http://typesense:8108`).
- **`src/schemas/`**: Typesense collection schemas for `posts` and `profiles`.
- **`src/models/`**: Auto-creates Typesense collections on startup and runs CRUD/search operations.
- **`src/handlers/`**: RabbitMQ consumers (`posts.event.handler.js`, `profiles.event.handler.js`).
- **`src/routes/search.route.js` & `src/controllers/search.controller.js`**: HTTP search endpoints.
- **`src/utils/redis.util.js`, `amqp.util.js`, `logger.util.js`**: Redis set lookup, RabbitMQ consumer, and Winston logger.

---

### **// API Endpoints 🌐**

All routes require the `x-user-id` header (set automatically by the API Gateway from the user's JWT) and are accessible via `/v1/search/*`:

| Method | Endpoint | Description | Query Params |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/search/posts` | Search public posts by description or hashtags | `searchQuery` (required) |
| `GET` | `/api/search/profiles` | Search active user profiles by username or real name | `searchQuery` (required) |

---

### **// RabbitMQ Events 🐇**

Uses the `api_events` topic exchange:

- **Consumes**:
  - `post.created` → Indexes new post in Typesense `posts` collection.
  - `post.updated` → Updates post description, hashtags, privacy, and `postIsEdited` flag.
  - `post.deleted` → Removes post document from Typesense `posts` collection.
  - `profile.search` → Indexes new profile in Typesense `profiles` collection.
  - `profile.search.update` → Updates `userRealName`, `userProfilePic`, and `userRole`.
  - `search.deactivate` → Marks profile as `userIsDeactivated: 1`.
  - `search.reactivate` → Marks profile as `userIsDeactivated: 0`.

---

### **// Tech Stack 🤖**

- **Search Engine** (`typesense`)
- **Express 5**
- **Messaging & Cache** (`amqplib`, `ioredis`, `express-rate-limit`, `rate-limit-redis`, `rate-limiter-flexible`)
- **Validation & Security** (`joi`, `helmet`, `cors`, `winston`)

---

### **// Environment Variables ⚙️**

Create a `.env` file inside `search-service/`:

```env
PORT=3005
NODE_ENV=DEVELOPMENT
DATABASE_URI=mongodb+srv://<user>:<password>@<cluster>/<db>
TYPESENSE_API_KEY=your_typesense_api_key
```

> **Note:** Ensure `TYPESENSE_API_KEY` matches the key configured in the root `.env` for the `typesense` container. Typesense (`http://typesense:8108`), Redis (`redis:6379`), and RabbitMQ (`amqp://rabbitmq:5672`) targets are configured for Docker networking.

---

### **// Running the Service 🚀**

- **With Docker Compose** (from the root directory):
  ```bash
  docker compose up --build search-service
  ```
- **Standalone (Development)**:
  ```bash
  cd search-service
  npm install
  npm run dev
  ```

---

<div align="center">

[⬅️ Back to Main README](../README.md)

</div>
