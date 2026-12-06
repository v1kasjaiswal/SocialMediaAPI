# <div align="center">**✨PROFILE SERVICE✨**
</div>

#### <div align="center">***- User Profile Management, Deactivation & Follow Events 👤***</div>

<div align="justify">

The **Profile Service** manages user profiles in MongoDB (`ProfileDB`). Profiles are automatically created when a user verifies their email in `auth-service`, can be viewed or updated by username, and emit RabbitMQ events to keep `search-service`, `socialgraph-service`, and `auth-service` synchronized.

</div>

---

### **// Features ⚡**

- **Automatic Profile Creation**: Listens to `profile.create` from `auth-service` to provision profiles on email verification.
- **Profile Lookup & Updates**: Fetch profiles by `userName` and update bio, real name, profile picture URL, role (`Private User`, `Brand`, `Creator`), website, birthday, and gender.
- **Deactivation Tracking**: Maintains a `deactivated:userIds` set in Redis so `search-service` can filter out deactivated users' posts.
- **Follow / Unfollow Dispatch**: Publishes `profile.follow` and `profile.unfollow` events to RabbitMQ for `socialgraph-service`.
- **Account Deactivation Flow**: Initiates deactivation via `account.deactivate` event without deleting data prematurely.

---

### **// Project Structure 🗂️**

- **`src/server.js`**: Connects MongoDB and RabbitMQ, subscribes to profile lifecycle events, and mounts `/api/profile`.
- **`src/routes/profile.route.js` & `src/controllers/profile.controller.js`**: Profile HTTP endpoints and event triggers.
- **`src/handlers/profile.event.handler.js`**: Handles `profile.create`, `profile.deactivated`, and `profile.reactivated` events.
- **`src/models/profile.model.js` & `src/schemas/profile.schema.js`**: Mongoose schema and DB queries in `ProfileDB`.
- **`src/utils/redis.util.js` & `amqp.util.js`**: Redis set helper (`deactivated:userIds`) and RabbitMQ publisher/consumer.
- **`src/validators/`**: Joi validation for environment variables and profile updates.

---

### **// API Endpoints 🌐**

All routes require the `x-user-id` header (set automatically by the API Gateway from the user's JWT) and are accessible via `/v1/profile/*`:

| Method | Endpoint | Description | Inputs |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/profile/u/:userName` | Fetch an active user profile | Param: `userName` |
| `PATCH` | `/api/profile/u/:userName` | Update own profile details | Param: `userName`, Body: `userRealName`, `userProfilePic`, `userRole`, `userBio`, `userSite`, `userBDay`, `userGender` |
| `DELETE` | `/api/profile/u/:userName` | Request account deactivation email | Param: `userName` |
| `POST` | `/api/profile/u/:userName/follow` | Follow a user profile | Param: `userName` |
| `DELETE` | `/api/profile/u/:userName/follow` | Unfollow a user profile | Param: `userName` |

---

### **// RabbitMQ Events 🐇**

Uses the `api_events` topic exchange:

- **Consumes**:
  - `profile.create` → Creates profile in MongoDB, then emits `socialgraph.create` and `profile.search`.
  - `profile.deactivated` → Marks profile deactivated, adds `userId` to Redis `deactivated:userIds`, emits `search.deactivate`.
  - `profile.reactivated` → Marks profile active, removes `userId` from Redis `deactivated:userIds`, emits `search.reactivate`.
- **Publishes**:
  - `socialgraph.create`, `profile.search`, `profile.search.update`
  - `search.deactivate`, `search.reactivate`, `account.deactivate`
  - `profile.follow`, `profile.unfollow`

---

### **// Tech Stack 🤖**

- **Express 5** & **MongoDB** (`mongoose`)
- **Redis & Rate Limiting** (`ioredis`, `express-rate-limit`, `rate-limiter-flexible`)
- **Messaging** (`amqplib`)
- **Validation & Security** (`joi`, `helmet`, `cors`, `winston`)

---

### **// Environment Variables ⚙️**

Create a `.env` file inside `profile-service/`:

```env
PORT=3006
NODE_ENV=DEVELOPMENT
DATABASE_URI=mongodb+srv://<user>:<password>@<cluster>/<db>
```

> **Note:** Redis (`redis:6379`) and RabbitMQ (`amqp://rabbitmq:5672`) connection targets are configured for Docker networking.

---

### **// Running the Service 🚀**

- **With Docker Compose** (from the root directory):
  ```bash
  docker compose up --build profile-service
  ```
- **Standalone (Development)**:
  ```bash
  cd profile-service
  npm install
  npm run dev
  ```

---

<div align="center">

[⬅️ Back to Main README](../README.md)

</div>
