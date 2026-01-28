# 🛠️ EventAI Backend

A **Node.js + Express + PostgreSQL backend** that powers the EventAI platform.
It provides secure APIs for **event management, ticket booking, user authentication, and admin controls**.

This backend serves both:

* **User Event Booking Frontend**
* **Admin Event Dashboard**

---

## ✨ Features

### 🔐 Authentication

* JWT-based authentication
* User profile API (`/api/auth/me`)
* Secure password hashing

### 🎟️ Event Management

* Create events
* Update events
* Delete events
* Fetch all events
* Track total and available slots
* Store flyer image paths

### 📦 Booking System

* Book tickets for events
* Store booking records
* Reduce available slots automatically
* Prevent overbooking

### 🗄️ Database

* PostgreSQL with relational structure
* UUID-based primary keys
* Foreign key constraints
* Slot availability tracking

---

## ⚙️ Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** PostgreSQL
* **Auth:** JWT, bcrypt
* **File Uploads:** Multer / Static File Serving
* **Environment Config:** dotenv

---

## 📁 Project Structure

```
backend/
│
├── config/
│   └── db.js
│
├── routes/
│   ├── auth.routes.js
│   ├── events.routes.js
│   └── bookings.routes.js
│
├── middleware/
│   └── authMiddleware.js
│
├── uploads/
│   └── events/
│
├── server.js
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### 1️⃣ Clone Repository

```bash
git clone https://github.com/your-username/EventAI-Backend.git
cd EventAI-Backend
```

---

### 2️⃣ Install Dependencies

```bash
npm install
```

---

### 3️⃣ Configure Environment Variables

Create a `.env` file in the root:

```env
PORT=5000
DATABASE_URL=postgresql://username:password@localhost:5432/eventai
JWT_SECRET=your_secret_key
```

---

### 4️⃣ Start Server

### Development Mode

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

Server runs at:

```
http://localhost:5000
```

---

## 🗄️ Database Schema

### Events Table

```sql
CREATE TABLE IF NOT EXISTS events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  event_date DATE,
  start_time TIME,
  end_time TIME,
  location VARCHAR(255),
  ticket_price NUMERIC(10,2) DEFAULT 0,
  total_slots INT DEFAULT 0,
  available_slots INT DEFAULT 0,
  flyer TEXT,
  created_by UUID REFERENCES admins(id) ON DELETE SET NULL,
  created_at TIMESTAMP DEFAULT now()
);
```

---

### Bookings Table

```sql
CREATE TABLE IF NOT EXISTS booked_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  quantity INT NOT NULL,
  total_price NUMERIC(10,2) NOT NULL,
  booked_at TIMESTAMP DEFAULT now()
);
```

---

## 🔗 API Endpoints

### 🔐 Auth

| Method | Endpoint       | Description                |
| ------ | -------------- | -------------------------- |
| GET    | `/api/auth/me` | Get logged-in user profile |

---

### 🎟️ Events

| Method | Endpoint          | Description      |
| ------ | ----------------- | ---------------- |
| GET    | `/api/events`     | Get all events   |
| POST   | `/api/events/add` | Create new event |
| PUT    | `/api/events/:id` | Update event     |
| DELETE | `/api/events/:id` | Delete event     |

---

### 📦 Bookings

| Method | Endpoint                | Description               |
| ------ | ----------------------- | ------------------------- |
| POST   | `/api/bookings`         | Book tickets for an event |
| GET    | `/api/bookings/:userId` | Get user bookings         |

---

## 🖼️ Image Upload System

### Folder:

```
uploads/events/
```

### How It Works:

* Backend stores **image path** in DB
* Frontend loads it like:

```js
<img src={`http://localhost:5000${event.flyer}`} />
```

### Static File Serving:

```js
app.use("/uploads", express.static("uploads"));
```

---

## 🛡️ Security

* Passwords hashed using **bcrypt**
* Protected routes using **JWT middleware**
* Role-based access for admins
* SQL injection protection via parameterized queries

---

## 📌 Important Notes

* PostgreSQL must be running before starting server
* `.env` file is required
* Backend must run before frontend
* UUID types must match between foreign keys

---

## 🧠 Future Enhancements

* Admin analytics dashboard
* Payment integration
* Booking cancellation system
* QR code ticket generation

---

## 👨‍💻 Developed By

**Fateen Fatima**
Full Stack Developer
EventAI Project

---

## ⭐ Support

If you find this useful, please:

```bash
⭐ Star this repository on GitHub
```
