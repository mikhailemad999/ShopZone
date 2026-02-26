# 🛒 ShopZone — Full Stack E-Commerce Platform

A modern full-stack e-commerce platform built with **Django REST Framework** (backend) and **React + Vite** (frontend).

---

## ✨ Features

- 🔐 JWT Authentication (Register / Login / Logout)
- 🛍️ Product catalog with search, filter by category, and sort
- 🛒 Cart management (add / update / remove items)
- 📦 Order checkout and order history
- 🔑 Role-based access (Admin vs Customer)
- 📊 Admin dashboard with analytics
- 📁 Product image uploads
- 📱 Responsive dark-themed UI

---

## 🏗️ Tech Stack

| Layer     | Technology                                  |
|-----------|---------------------------------------------|
| Frontend  | React 18, Vite, React Router v6, Bootstrap 5 |
| Backend   | Django 4.2, Django REST Framework            |
| Auth      | JWT (SimpleJWT) with token blacklist         |
| Database  | SQLite (dev) — easily swappable to PostgreSQL |
| Charts    | Chart.js + react-chartjs-2                   |

---

## 🚀 Getting Started

### Prerequisites
- Python 3.10+
- Node.js 18+
- pip

---

### 1. Clone the repository
```bash
git clone https://github.com/mikhailemad999/ShopZone.git
cd ShopZone
```

---

### 2. Backend Setup

```bash
cd backend

# Create and activate virtual environment
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS/Linux

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py migrate

# Seed sample data (optional)
python seed_data.py

# Start the server
python manage.py runserver
```

Backend runs at: **http://localhost:8000**

---

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

Frontend runs at: **http://localhost:5173**

> The Vite dev server proxies `/api` and `/media` requests to `http://localhost:8000` automatically.

---

## 📁 Project Structure

```
ShopZone/
├── backend/
│   ├── accounts/        # User model, auth (register/login/logout)
│   ├── store/           # Products, Categories, Cart, Orders
│   ├── analytics/       # Sales analytics API
│   ├── ecommerce/       # Project settings & URLs
│   ├── seed_data.py     # Sample data seeder
│   └── manage.py
│
└── frontend/
    ├── src/
    │   ├── api/         # Axios instance + API helpers
    │   ├── context/     # AuthContext, CartContext
    │   ├── components/  # Navbar, ProtectedRoute, Spinner
    │   ├── pages/       # All pages including admin
    │   └── App.jsx
    ├── vite.config.js
    └── package.json
```

---

## 🔑 API Endpoints

| Method | Endpoint                    | Description          |
|--------|-----------------------------|----------------------|
| POST   | `/api/auth/register/`       | Register user        |
| POST   | `/api/auth/login/`          | Login & get tokens   |
| POST   | `/api/auth/logout/`         | Blacklist token      |
| GET    | `/api/products/`            | List products        |
| GET    | `/api/categories/`          | List categories      |
| GET/POST | `/api/cart/`              | View / add to cart   |
| POST   | `/api/orders/checkout/`     | Place an order       |
| GET    | `/api/orders/`              | List user orders     |
| GET    | `/api/analytics/sales/`     | Sales summary (admin)|

---

## 👤 Demo Accounts

After seeding, you can use these demo accounts:

| Role     | Username | Password  |
|----------|----------|-----------|
| Admin    | admin    | admin123  |
| Customer | customer | pass1234  |

---

## 📄 License

MIT License
