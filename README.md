# Experiment 3.1.1: React-Express Integration with Axios

## 📌 Project Overview
This project demonstrates a full-stack MERN (MongoDB, Express, React, Node.js) application. The goal is to connect a React frontend to an Express API to fetch and display product data stored in a MongoDB database using the Axios library.

## 🛠️ Technology Stack
- **Frontend:** React 18, Axios, Bootstrap 5
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose

## 🚀 Setup Instructions

### Backend Setup
1. `cd backend`
2. `npm install`
3. `node server.js` (Runs on http://localhost:5000)

### Frontend Setup
1. `cd frontend`
2. `npm install`
3. `npm start` (Runs on http://localhost:3000)

## 📡 API Endpoints
- `GET /api/products`: Retrieve all products.
- `POST /api/products`: Add a new product (Fields: `name`, `price`).
