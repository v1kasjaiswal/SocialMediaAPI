# <div align="center">**✨SOCIAL GRAPH SERVICE✨**
</div>

#### <div align="center">***- Follower & Following Relationship Service (Standalone / In-Progress) 🕸️***</div>

<div align="justify">

The **Social Graph Service** manages follower and following relationships between user profiles in MongoDB (`socialGraphDB`). It consumes profile creation and follow/unfollow events from RabbitMQ and exposes endpoints to fetch a user's followers and followings with counts.

> **Status Note:** This service is currently **standalone / work-in-progress** — it is not yet wired into `docker-compose.yaml` or `api-gateway`, and does not currently have a `Dockerfile`.

</div>

---

### **// Features ⚡**

- **Social Graph Provisioning**: Creates a `socialGraph` document (`followers: []`, `followings: []`) when a new profile is created.
- **Follow Sync**: Updates `followings` and `followers` arrays via `$addToSet` when `profile.follow` events are received.
- **Followers & Followings Queries**: Exposes HTTP endpoints returning follower/following lists and counts.

---

### **// Project Structure 🗂️**

- **`src/server.js`**: Connects MongoDB and RabbitMQ, subscribes to social graph events, and mounts `/api/socialgraph`.
- **`src/routes/social.graph.route.js` & `src/controllers/social.graph.controller.js`**: Endpoints to query followers and followings.
- **`src/handlers/social.graph.handler.js`**: RabbitMQ consumers for `socialgraph.create`, `profile.follow`, and `profile.unfollow` (`unFollowSocialgraphProfile` is currently a stub).
- **`src/models/social.graph.model.js` & `src/schemas/social.graph.schema.js`**: Mongoose schema (`profileId`, `followers`, `followings`) in `socialGraphDB`.
- **`src/middlewares/`**: `auth.middleware.js` (`x-user-id`), request logger, and error handler.
- **`src/validators/creds.validator.js`**: Joi validation for `PORT` and `DATABASE_URI`.

---

### **// API Endpoints 🌐**

All routes require the `x-user-id` header:

| Method | Endpoint | Description | Query Params |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/socialgraph/followers` | Get a profile's followers and count | `userId` (profile ID) |
| `GET` | `/api/socialgraph/followings` | Get a profile's followings and count | `userId` (profile ID) |

---

### **// RabbitMQ Events 🐇**

Uses the `api_events` topic exchange:

- **Consumes**:
  - `socialgraph.create` → Initializes an empty social graph record for `{ profileId }`.
  - `profile.follow` → Adds `userProfileToFollow` to `signedInUser`'s `followings` and vice versa.
  - `profile.unfollow` → Subscribed (handler currently pending implementation).

---

### **// Tech Stack 🤖**

- **Express 5** & **MongoDB** (`mongoose`)
- **Messaging** (`amqplib`)
- **Validation & Security** (`joi`, `helmet`, `cors`, `winston`)

---

### **// Environment Variables ⚙️**

Create a `.env` file inside `socialgraph-service/`:

```env
PORT=3007
DATABASE_URI=mongodb+srv://<user>:<password>@<cluster>/<db>
```

> **Note:** RabbitMQ (`amqp://rabbitmq:5672`) connection is configured for Docker networking.

---

### **// Running the Service 🚀**

```bash
cd socialgraph-service
npm install
npm run dev
```

*(Before running standalone in Express 5, ensure any unfinished stubs like the empty `socialGraphRouter.use()` call in `src/routes/social.graph.route.js` are completed or removed.)*

---

<div align="center">

[⬅️ Back to Main README](../README.md)

</div>
