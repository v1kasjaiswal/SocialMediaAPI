# <div align="center">**✨MEDIA SERVICE✨**
</div>

#### <div align="center">***- Image Upload, Storage & Cleanup Service 🖼️***</div>

<div align="justify">

The **Media Service** handles image uploads for posts and user profile pictures. It processes `multipart/form-data` uploads in memory using Multer, stores images on **ImageKit**, persists media metadata in MongoDB (`PostDB`), and automatically cleans up deleted post media when notified by `post-service` via RabbitMQ.

</div>

---

### **// Features ⚡**

- **Post Media Uploads**: Accepts up to `10` images per request (max `5 MB` each) under the `files` field.
- **Profile Picture Uploads**: Accepts a single image (max `5 MB`) under the `file` field and returns the uploaded ImageKit URL & metadata.
- **Cloud Storage Integration**: Uploads and deletes files on ImageKit (`/medias` folder).
- **Automatic Media Cleanup**: Listens for `post.deleted` events on RabbitMQ to remove orphaned images from both ImageKit and MongoDB.
- **Rate Limiting & Auth**: Protects all routes with `x-user-id` verification and Redis-backed rate limiters.

---

### **// Project Structure 🗂️**

- **`src/server.js`**: Connects to MongoDB and RabbitMQ, subscribes to `post.deleted`, and starts Express.
- **`src/routes/media.route.js` & `src/controllers/media.controller.js`**: Upload and media listing handlers.
- **`src/middlewares/`**: Auth (`x-user-id`), Multer memory upload filters (`media.multer.middleware.js`, `profile.pic.multer.middleware.js`), rate limiters, logging, and error handling.
- **`src/handlers/event.handler.js`**: Deletes ImageKit files and MongoDB records on `post.deleted`.
- **`src/models/` & `src/schema/`**: Mongoose models/schemas for `media` and `profilepic` in `PostDB`.
- **`src/config/imagekit.config.js` & `src/utils/imagekit.util.js`**: ImageKit SDK configuration and upload/delete helpers.
- **`src/validators/creds.validator.js`**: Joi validation for environment variables.

---

### **// API Endpoints 🌐**

All routes require the `x-user-id` header (set automatically by the API Gateway from the user's JWT) and are accessible via `/v1/media/*`:

| Method | Endpoint | Description | Payload / Field |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/media/upload` | Upload up to 10 post images (5 MB each) | `multipart/form-data`: `files` |
| `POST` | `/api/media/profilepic` | Upload a profile picture (5 MB max) | `multipart/form-data`: `file` |
| `GET` | `/api/media/all` | Fetch all uploaded media records | — |

---

### **// RabbitMQ Events 🐇**

Uses the `api_events` topic exchange:

- **Consumes**:
  - `post.deleted` → Fetches matching media IDs, deletes files from ImageKit, and removes their metadata from MongoDB.

---

### **// Tech Stack 🤖**

- **Express 5** & **MongoDB** (`mongoose`)
- **Uploads & Cloud Storage** (`multer`, `imagekit`)
- **Messaging & Cache** (`amqplib`, `ioredis`, `express-rate-limit`, `rate-limit-redis`, `rate-limiter-flexible`)
- **Validation & Logging** (`joi`, `helmet`, `cors`, `winston`)

---

### **// Environment Variables ⚙️**

Create a `.env` file inside `media-service/`:

```env
PORT=3003
NODE_ENV=DEVELOPMENT
DATABASE_URI=mongodb+srv://<user>:<password>@<cluster>/<db>
IMAGEKIT_PUB_KEY=your_imagekit_public_key
IMAGEKIT_PRV_KEY=your_imagekit_private_key
IMAGEKIT_ENDPOINT=https://ik.imagekit.io/your_id
```

> **Note:** `Dockerfile` exposes port `3003` (default in `creds.validator.js` is `3000` if `PORT` is omitted). Redis (`redis:6379`) and RabbitMQ (`amqp://rabbitmq:5672`) are configured for Docker networking.

---

### **// Running the Service 🚀**

- **With Docker Compose** (from the root directory):
  ```bash
  docker compose up --build media-service
  ```
- **Standalone (Development)**:
  ```bash
  cd media-service
  npm install
  npm run dev
  ```

---

<div align="center">

[⬅️ Back to Main README](../README.md)

</div>
