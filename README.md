# 🌾 AgriHouse Marketplace

A Full Stack MERN Agriculture Marketplace Platform that connects farmers directly with buyers, eliminating middlemen and enabling transparent agricultural trade.

---

## 📌 Project Overview

AgriHouse is a digital agriculture marketplace where:

- Farmers can register and sell products directly.
- Buyers can browse and purchase products.
- Admin can manage users and products.
- Users can view product details and marketplace listings.
- Secure authentication is implemented using JWT.

This project was developed as part of the Full Stack Development Internship Assignment.

---

# 🚀 Features

## 👨‍🌾 Farmer Module

- Farmer Registration
- Farmer Login
- Farmer Dashboard
- Add Product
- Edit Product
- Delete Product
- View Own Products
- Profile Management

---

## 🛒 Buyer Module

- Buyer Registration
- Buyer Login
- Browse Marketplace
- View Product Details
- Wishlist
- Buyer Dashboard
- Profile Management

---

## 👨‍💼 Admin Module

- Admin Dashboard
- View All Users
- View All Products
- Delete Products
- Marketplace Analytics
- Reports Page

---

## 🏪 Marketplace Features

- Product Listing
- Product Search
- Category Filtering
- Product Details Page
- Responsive Design

---

## 🔐 Authentication & Security

- JWT Authentication
- Protected Routes
- Role-Based Access Control
- Farmer Access
- Buyer Access
- Admin Access

---

# 🛠️ Tech Stack

## Frontend

- React.js
- React Router DOM
- Axios
- Tailwind CSS
- React Icons
- Lucide React

## Backend

- Node.js
- Express.js

## Database

- MongoDB
- Mongoose

## Authentication

- JWT
- bcryptjs

## Development Tools

- Git
- GitHub
- VS Code
- Postman

---

# 📂 Project Structure

```bash
agrihouse-marketplace/

├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── utils/
│   └── server.js
│
└── README.md
```

---

# 🗄️ Database Collections

## Users Collection

```json
{
  "_id": "",
  "name": "",
  "email": "",
  "password": "",
  "role": "farmer | buyer | admin",
  "phone": "",
  "address": "",
  "profileImage": ""
}
```

---

## Products Collection

```json
{
  "_id": "",
  "productName": "",
  "category": "",
  "description": "",
  "quantity": 0,
  "price": 0,
  "location": "",
  "image": "",
  "farmerId": ""
}
```

---

# 🔗 API Endpoints

## Authentication

### Register User

```http
POST /api/auth/register
```

### Login User

```http
POST /api/auth/login
```

### Get Profile

```http
GET /api/auth/profile
```

---

## Products

### Get All Products

```http
GET /api/products
```

### Get Product By ID

```http
GET /api/products/:id
```

### Add Product

```http
POST /api/products
```

### Update Product

```http
PUT /api/products/:id
```

### Delete Product

```http
DELETE /api/products/:id
```

---

## Admin

### Dashboard Stats

```http
GET /api/admin/dashboard
```

---

# ⚙️ Installation Guide

## 1 Clone Repository

```bash
git clone https://github.com/yourusername/agrihouse-marketplace.git
```

---

## 2 Backend Setup

```bash
cd backend

npm install
```

Create `.env`

```env
PORT=5000

MONGO_URI=mongodb://127.0.0.1:27017/agrihouse

JWT_SECRET=your_jwt_secret
```

Start Backend

```bash
npm run dev
```

---

## 3 Frontend Setup

```bash
cd frontend

npm install
```

Start Frontend

```bash
npm run dev
```

---

# 🌐 Application URLs

Frontend

```bash
http://localhost:5173
```

Backend

```bash
http://localhost:5000
```

---

# 📸 Screenshots

## Home Page

![Home Page](./screenshots/home.png)

![](./screenshots/home2.png)

![](./screenshots/home3.png)

![](./screenshots/home4.png)

![](./screenshots/home5.png)

---

## Marketplace Page

![Marketplace](./screenshots/marketplace.png)

---
## Login Page

![Login](./screenshots/login.png)

---

## Register Page

![Register](./screenshots/register.png)

---

## Product Details

![Product-Details](./screenshots/product-details.png)
![](./screenshots/product-details2.png)
---

## Farmer Dashboard

![Farmer Dashboard](./screenshots/farmer-dashboard.png)

---

## Buyer Dashboard

![Buyer Dashboard](./screenshots/buyer-dashboard.png)

---

## Admin Dashboard

![Admin Dashboard](./screenshots/admin-dashboard.png)



---

## Add Product

![Add-product](./screenshots/add-product.png)

---

## Order 

![Order](./screenshots/order.png)
---

# 🤖 AI Utilization

AI tools were used during development for:

- UI/UX Design Suggestions
- Component Structure Generation
- API Development
- Dashboard Design
- Error Debugging
- Code Optimization

All generated code was reviewed, customized, tested, and integrated manually.

---

# 🎯 Future Enhancements

- Order Management
- Payment Gateway Integration
- Real-Time Chat
- Product Reviews & Ratings
- Notifications
- AI Crop Recommendations
- Farmer Analytics
- Mobile Application

---

# 👨‍💻 Author

### Lalan Kumar

Full Stack Developer

Email:
lk180186@gmail.com

GitHub:
https://github.com/Lalan03

LinkedIn:
https://www.linkedin.com/in/lalan-kumar-5177b6259/

---

# 📜 License

This project is developed for educational and internship assessment purposes.

© 2026 AgriHouse Marketplace. All Rights Reserved.