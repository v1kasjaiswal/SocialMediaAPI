# <div align="center">**✨SOCIAL MEDIA API✨**
</div>

#### <div align="center">***- Scalable Event-Driven Microservices Backend 🚀***</div>

<div align="justify">

**SocialMediaAPI** is a backend microservices platform for a social media application built with **Node.js**, **Express 5**, **MongoDB**, **Redis**, **RabbitMQ**, **Typesense**, and **Docker**. An API Gateway handles routing, rate limiting, and JWT authentication, while independent services communicate asynchronously over a RabbitMQ topic exchange (`api_events`) for emails, media cleanup, profile provisioning, and real-time search indexing.

</div>

---

### **// Architecture & Workflow 🏗️**

1. **Client → API Gateway (`:3000`)**: Every HTTP request enters through `api-gateway` at `/v1/*`, passes Redis rate limiting, and (except `/v1/auth/*`) is verified via JWT (`Authorization: Bearer <token>`). The gateway injects `x-user-id` and rewrites `/v1/*` → `/api/*`.
2. **Synchronous Service Calls**: Services read/write their own MongoDB databases (`AuthDB`, `PostDB`, `ProfileDB`), cache hot reads in Redis (`post-service`), upload images to ImageKit (`media-service`), and query Typesense (`search-service`).
3. **Asynchronous Event Sync (RabbitMQ `api_events`)**: Actions like registration, email verification, post creation/deletion, and account deactivation publish topic events so `mail-service`, `profile-service`, `media-service`, `post-service`, and `search-service` stay synchronized without tight coupling.

```mermaid
flowchart LR
    Client["Client / Postman"] --> GW["API Gateway"]
    GW -->|/v1/auth| Auth["auth-service"]
    GW -->|/v1/post| Post["post-service"]
    GW -->|/v1/media| Media["media-service"]
    GW -->|/v1/search| Search["search-service"]
    GW -->|/v1/profile| Profile["profile-service"]

    Auth <-->|api_events| RMQ(("RabbitMQ"))
    Post <-->|api_events| RMQ
    Profile <-->|api_events| RMQ
    RMQ -->|events| Mail["mail-service"]
    RMQ -->|events| Media
    RMQ -->|events| Search
    RMQ -->|events| SG["socialgraph-service"]
```

---

### **// Microservices 🧩**

Each service has its own dedicated README with endpoints, environment variables, and local run instructions:

| Service | Port | Responsibility | Documentation |
| :--- | :--- | :--- | :--- |
| **API Gateway** | `3000` | Reverse proxy, JWT verification, path rewrite (`/v1` → `/api`), rate limiting | [api-gateway/README.md](./api-gateway/README.md) |
| **Auth Service** | `3001` | Registration, Argon2id hashing, JWT/refresh tokens, verification & deactivation | [auth-service/README.md](./auth-service/README.md) |
| **Post Service** | `3002` | Post CRUD, privacy controls, Redis caching, post lifecycle events | [post-service/README.md](./post-service/README.md) |
| **Media Service** | `3003` | ImageKit uploads (post media & profile pics) and `post.deleted` cleanup | [media-service/README.md](./media-service/README.md) |
| **Mail Service** | `3004` | Event-driven MJML email templates via Nodemailer (dev) & Resend (prod) | [mail-service/README.md](./mail-service/README.md) |
| **Search Service** | `3005` | Typo-tolerant Typesense search for posts & profiles with Redis deactivation filter | [search-service/README.md](./search-service/README.md) |
| **Profile Service** | `3006` | User profiles, deactivation tracking, and follow/unfollow event dispatch | [profile-service/README.md](./profile-service/README.md) |
| **Social Graph Service** *(WIP)* | `3007` | Standalone follower/following service (not yet wired into Docker/Gateway) | [socialgraph-service/README.md](./socialgraph-service/README.md) |

---

### **// Features ⚡**

- **JWT & Refresh Token Auth**: Short-lived access tokens (`15m`), 7-day refresh tokens, and 10-minute guardian tokens for email links.
- **Automated Email Flows**: Verification, deactivation, and reactivation emails rendered with MJML.
- **Cloud Media Management**: Multi-image uploads via Multer + ImageKit with automatic deletion when a post is deleted.
- **Fast Caching & Rate Limiting**: Redis-backed request rate limiters across services and response caching in `post-service`.
- **Full-Text Search**: Typo-tolerant Typesense indexing updated in real time via RabbitMQ events.
- **Containerized Setup**: One-command startup for all core services, Redis, RabbitMQ, and Typesense via Docker Compose.

---

### **// Tech Stack 🤖**

- **Runtime & Framework**: Node.js 22, Express 5
- **Databases & Search**: MongoDB (Mongoose), Redis (`ioredis`), Typesense
- **Message Broker**: RabbitMQ (`amqplib`)
- **Auth & Validation**: JSON Web Tokens (`jsonwebtoken`), Argon2, Joi
- **Media & Email**: ImageKit, Multer, MJML, Nodemailer, Resend
- **Infrastructure & Logging**: Docker, Docker Compose, Helmet, CORS, Winston

---

### **// Setup & Installation 📲**

#### Prerequisites
- [Docker & Docker Compose](https://docs.docker.com/get-docker/) (recommended) or Node.js 22+
- A **MongoDB** connection URI (e.g., MongoDB Atlas)
- An **ImageKit** account (for `media-service`)
- **Gmail App Password** / **Resend API Key** (for `mail-service`)

#### 1. Clone the Repository
```bash
git clone https://github.com/v1kasjaiswal/SocialMediaAPI.git
cd SocialMediaAPI
```

#### 2. Configure Environment Files
Create a `.env` file in the **root directory** (used by the `typesense` container in `docker-compose.yaml`):
```env
TYPESENSE_API_KEY=your_typesense_api_key
```

Then create a `.env` file inside each service folder (`api-gateway`, `auth-service`, `mail-service`, `media-service`, `post-service`, `profile-service`, `search-service`) using the exact variables listed in each service's README.

#### 3. Start Everything with Docker Compose
```bash
docker compose up --build
```

Once running, the infrastructure and gateway are available at:
- **API Gateway**: `http://localhost:3000`
- **RabbitMQ Management UI**: `http://localhost:15672`
- **Redis**: `localhost:6379`
- **Typesense**: `http://localhost:8108`

---

### **// How to Use 🔗**

All client requests go through the **API Gateway** at `http://localhost:3000`:

1. **Register a User**:
   `POST http://localhost:3000/v1/auth/register` with `{ "userName", "userEmail", "userPassword" }`.
2. **Verify Email**:
   Check your inbox for the verification email from `mail-service` and open the link (`GET /v1/auth/verify-mail?token=...`). This activates your account and automatically creates your profile.
3. **Sign In**:
   `POST http://localhost:3000/v1/auth/signin` with `{ "userEmail", "userPassword" }` to receive your `accessToken` and `refreshToken`.
4. **Call Protected Endpoints**:
   Include `Authorization: Bearer <accessToken>` in the header for all other routes:
   - **Upload Media**: `POST /v1/media/upload` (form-data `files`)
   - **Create / View Posts**: `POST /v1/post/createpost`, `GET /v1/post/all`
   - **View / Update Profile**: `GET /v1/profile/u/:userName`, `PATCH /v1/profile/u/:userName`
   - **Search Posts & Profiles**: `GET /v1/search/posts?searchQuery=...`, `GET /v1/search/profiles?searchQuery=...`

---

### **// Contribution Guidelines 📝**

- Fork the repository and clone it to your local machine.
- Create a new branch for your changes.
- Make your changes and commit them to your branch.
- Push your changes to your fork and open a pull request.
- Please ensure that your pull request follows the guidelines.
- I will review your changes and merge them into the main repository.

---

### **// License 📜**

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

---

### **// Support 💖**

If you like this project, please consider giving it a ⭐. It will help me grow and improve. Thanks! 🚀

---

<div align="center">
Made with 💖 by Vikas Jaiswal
</div>
