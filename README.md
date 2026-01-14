# 🎫 Ticketing System – Full Stack Assignment

A full-stack Ticketing System built to simulate real-world IT support / customer service workflows with role-based access.

---

## 🧰 Tech Stack

### Backend
- Java 17
- Spring Boot
- Spring Data JPA
- PostgreSQL
- Lombok

### Frontend
- Next.js (App Router)
- React
- TypeScript
- Fetch API
- Basic CSS / inline styling

---

## ✨ Features Implemented

### ✅ Authentication (Basic)
- Login / Logout (frontend-based simulation)
- Role-based UI control (USER / SUPPORT / ADMIN)

### ✅ User Dashboard
- View own tickets
- Create new tickets
- View ticket status & priority
- View ticket details

### ✅ Ticket Management
- Ticket lifecycle:
  - OPEN → IN_PROGRESS → RESOLVED → CLOSED
- Add comments to tickets
- Update ticket status (SUPPORT / ADMIN only)
- Track ticket creator & assignee

### ✅ Admin Panel
- View all tickets
- View all users (mocked in UI)
- Role visibility enforced on frontend

### ✅ Backend APIs
- Create ticket
- Get tickets by user
- Get ticket by ID
- Update ticket status
- CORS enabled for frontend

### ✅ Validation
- Required field checks (frontend)
- Backend entity constraints
- Enum-based status & priority

---

## 🚀 Running the Project

### Backend
```bash
cd ticketing-backend
./mvnw spring-boot:run
