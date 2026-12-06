# <div align="center">**✨MAIL SERVICE✨**
</div>

#### <div align="center">***- Event-Driven Transactional Email Worker 📧***</div>

<div align="justify">

The **Mail Service** is an asynchronous email microservice that listens for account and verification events on RabbitMQ, compiles responsive MJML templates into HTML, and sends emails using **Nodemailer (Gmail)** in development or **Resend** in production.

</div>

---

### **// Features ⚡**

- **Event-Driven Delivery**: Subscribes to RabbitMQ events without blocking user-facing API requests.
- **Responsive Email Templates**: Uses MJML templates compiled dynamically at runtime for verification, deactivation, and reactivation flows.
- **Dual Mail Providers**: Automatically switches between Nodemailer (Gmail) for local/dev testing and Resend when `NODE_ENV=PRODUCTION`.
- **Security & Logging**: Includes Express middleware (`helmet`, `cors`, Redis rate limiting, Winston logs) on port `3004`.

---

### **// Project Structure 🗂️**

- **`src/server.js`**: Connects to RabbitMQ, subscribes to all 6 mail events, and starts the service on port `3004`.
- **`src/handlers/mail.event.handler.js`**: Event handlers that render templates and dispatch emails.
- **`src/templates/*.mjml`**: MJML templates for email verification, confirmation, deactivation, and reactivation.
- **`src/utils/template.util.js` & `mail.util.js`**: MJML-to-HTML compiler and mail sender wrapper.
- **`src/config/`**: Nodemailer (`node.mailer.config.js`) and Resend (`resend.config.js`) client setup.
- **`src/utils/amqp.util.js` & `logger.util.js`**: RabbitMQ consumer and Winston logger.
- **`src/validators/creds.validator.js`**: Joi validation for mail and environment credentials.

---

### **// RabbitMQ Events 🐇**

This service exposes **no HTTP API endpoints**. It listens on the `api_events` topic exchange for:

| Routing Key | Template Used | Purpose |
| :--- | :--- | :--- |
| `mail.verify` | `mail.verify.template.mjml` | Sends email verification link (`http://localhost:3000/v1/auth/verify-mail?token=...`) |
| `mail.verified` | `mail.verified.template.mjml` | Confirms email address has been verified |
| `mail.deactivate` | `profile.deactivate.template.mjml` | Sends account deactivation confirmation link |
| `mail.deactivated` | `mail.deactivated.template.mjml` | Confirms account has been deactivated |
| `mail.reactivate` | `profile.reactivate.template.mjml` | Sends account reactivation confirmation link |
| `mail.reactivated` | `mail.reactivated.template.mjml` | Confirms account has been reactivated |

---

### **// Tech Stack 🤖**

- **Mail & Templates** (`nodemailer`, `resend`, `mjml`)
- **Messaging** (`amqplib`)
- **Runtime & Middleware** (`express`, `helmet`, `cors`, `rate-limiter-flexible`, `joi`, `winston`)

---

### **// Environment Variables ⚙️**

Create a `.env` file inside `mail-service/`:

```env
PORT=3004
NODE_ENV=DEVELOPMENT
MAIL_USER=your_gmail_address@gmail.com
MAIL_PASS=your_gmail_app_password
RESEND_API_KEY=your_resend_api_key
```

> **Note:** Redis (`redis:6379`) and RabbitMQ (`amqp://rabbitmq:5672`) connection targets are configured for Docker networking.

---

### **// Running the Service 🚀**

- **With Docker Compose** (from the root directory):
  ```bash
  docker compose up --build mail-service
  ```
- **Standalone (Development)**:
  ```bash
  cd mail-service
  npm install
  npm run dev
  ```
  *(Use `npm run run` to execute without watch mode locally.)*

---

<div align="center">

[⬅️ Back to Main README](../README.md)

</div>
