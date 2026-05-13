
---

## Backend (movie-management-backend)

```md
# Movie Management Backend

REST API สำหรับระบบจัดการภาพยนตร์ พัฒนาด้วย Node.js, Express, TypeScript และ PostgreSQL

## ✨ Features

- RESTful API Architecture
- JWT Authentication
- Role-Based Authorization
- ระบบจัดการข้อมูลภาพยนตร์ (CRUD)
- PostgreSQL Database
- Prisma ORM
- Modular Structure
- Validation และ Error Handling
- Password Hashing
- Environment Configuration

## 🛠 Tech Stack

- Node.js
- Express.js
- TypeScript
- Prisma ORM
- PostgreSQL (NeonDB)
- JWT
- bcryptjs

## 📁 โครงสร้างโปรเจกต์

src/
├── modules/
│ ├── auth/
│ └── movies/
├── middlewares/
├── utils/
├── config/
└── prisma/

## 📦 ตัวอย่างโครงสร้าง Module

movies/
├── movies.controller.ts
├── movies.service.ts
├── movies.repository.ts
└── movies.route.ts

## 🚀 การเริ่มต้นใช้งาน

```bash
npm install
npm run dev