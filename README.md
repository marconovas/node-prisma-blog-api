# Node Prisma Blog API

Simple REST API that simulates a mini backend for a social/blog application.

## 🚀 Features

* Create users
* Create posts
* Comment on posts
* List posts with their comments and authors

## 🧱 Tech Stack

* Node.js
* Express
* Prisma ORM
* PostgreSQL

## 📦 Project Structure

src/
├── routes/
├── controllers/
├── services/
└── prisma/

## ⚙️ Installation

```bash
git clone https://github.com/your-username/node-prisma-blog-api.git
cd node-prisma-blog-api
npm install
```

## 🛠️ Setup Prisma

```bash
npx prisma init
npx prisma migrate dev
npx prisma generate
```

## ▶️ Run the server

```bash
npm run dev
```

## 📌 API Endpoints

### Create Post

POST /posts

### Comment on a Post

POST /posts/:id/comments

### Get Posts with Comments

GET /posts

## 🎯 Goal of this project

Practice relational data modeling and backend logic using Prisma.

## 📄 License

This project is for educational purposes.
