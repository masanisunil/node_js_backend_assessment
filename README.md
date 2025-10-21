# 🛍️ Node.js Backend Assessment

### 📦 Repository: `node_js_backend_assessment`

A complete **E-commerce backend API** built with **Node.js**, **Express**, **Sequelize**, and **MySQL**, featuring JWT authentication, Razorpay integration, and clean modular architecture.

---

## 🚀 Overview

This backend provides a robust REST API for a sample e-commerce platform with:
- 👑 **Admin** and 👤 **Customer** authentication (JWT)
- 🏷️ Brand & Category CRUD with pagination
- 💻 Product management (brand/category validation + filtering/search)
- 🏬 Store management & nearby store query (Haversine)
- 🛒 Cart operations and order creation with Razorpay payment
- ⚙️ Sequelize ORM + MySQL integration
- 🧩 Centralized error handling and input validation

---

## 🧱 Tech Stack

| Layer | Technology |
|-------|-------------|
| Runtime | Node.js (v18+) |
| Framework | Express.js |
| ORM | Sequelize |
| Database | MySQL |
| Authentication | JWT + bcrypt |
| Payments | Razorpay |
| Validation | Sequelize validation |
| Tools | Nodemon, dotenv, Postman |

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository
```bash
git clone https://github.com/<your-username>/node_js_backend_assessment.git
cd node_js_backend_assessment
```

### 2️⃣ Install Dependencies
```bash
npm install
```

### 3️⃣ Configure Environment
Create a `.env` file in the root folder and add:
```bash
PORT=3000

# Database
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=ecommerce_db
DB_DIALECT=mysql

# JWT
JWT_SECRET=your_jwt_secret_here

# Razorpay (use test keys for development)
RAZORPAY_KEY_ID=your_test_key_here
RAZORPAY_KEY_SECRET=your_test_secret_here
```

---

## 🗄️ Database Setup

Make sure MySQL is running locally.  
You can create a database manually:

```sql
CREATE DATABASE ecommerce_db;
```

Sequelize will automatically sync tables on first run (`sequelize.sync({ alter: true })`).

---

## ▶️ Run the Project

### Development mode (auto-restart on save)
```bash
npm run dev
```

### Production mode
```bash
npm start
```

Server will start at:
```
http://localhost:3000
```

---

## 🧪 Testing the APIs

You can test all APIs using **Postman**:

1. Import this collection:  
   👉 `Ecommerce_API_Postman_Collection_Final_Validated.json`
2. Log in as admin and customer to obtain tokens.
3. Set the environment variables:
   - `{{adminToken}}`
   - `{{customerToken}}`
4. Execute endpoints one by one.

---

## 📡 API Endpoints Summary

### 👑 Admin Authentication
| Method | Endpoint | Description | Auth |
|--------|-----------|-------------|------|
| POST | `/auth/admin/register` | Register new admin | ❌ |
| POST | `/auth/admin/login` | Login admin | ❌ |

---

### 🏷️ Brand Management
| Method | Endpoint | Description | Auth |
|--------|-----------|-------------|------|
| POST | `/admin/brands` | Create brand | ✅ |
| GET | `/admin/brands?page=&limit=` | Paginated brand list | ✅ |

---

### 🧭 Category Management
| Method | Endpoint | Description | Auth |
|--------|-----------|-------------|------|
| POST | `/admin/categories` | Create category | ✅ |
| GET | `/admin/categories?page=&limit=` | Paginated category list | ✅ |

---

### 💻 Product Management
| Method | Endpoint | Description | Auth |
|--------|-----------|-------------|------|
| POST | `/products` | Create product (brand + category validation) | ✅ |
| GET | `/products` | Public list (pagination + search + filter) | ❌ |
| GET | `/products/:id` | Get product by ID | ❌ |

---

### 👤 Customer Authentication
| Method | Endpoint | Description | Auth |
|--------|-----------|-------------|------|
| POST | `/auth/customer/register` | Register customer | ❌ |
| POST | `/auth/customer/login` | Login customer | ❌ |

---

### 🛒 Cart Management
| Method | Endpoint | Description | Auth |
|--------|-----------|-------------|------|
| POST | `/customer/cart` | Add product to cart | ✅ |
| GET | `/customer/cart` | View cart items | ✅ |
| DELETE | `/customer/cart/:id` | Remove cart item | ✅ |

---

### 🏬 Store Management
| Method | Endpoint | Description | Auth |
|--------|-----------|-------------|------|
| POST | `/stores` | Create store | ✅ |
| POST | `/stores/nearby` | Find nearby stores (within 5 km) | ❌ |

---

### 💳 Orders (Razorpay)
| Method | Endpoint | Description | Auth |
|--------|-----------|-------------|------|
| POST | `/orders/create` | Create order and generate Razorpay ID | ✅ |

---

## 🧩 Example Flow

1️⃣ Register and login as admin → get `adminToken`  
2️⃣ Create brand and category  
3️⃣ Create product using brand & category  
4️⃣ Register and login as customer → get `customerToken`  
5️⃣ Add product to cart  
6️⃣ Call `/orders/create` to generate Razorpay payment order  
7️⃣ (Optional) Verify via `/stores/nearby`

---

## 💳 Razorpay Integration Notes

Ensure you use **test mode** keys during local development.

Razorpay order is created using:
```js
razorpay.orders.create({
  amount: total * 100,
  currency: 'INR',
  receipt: String(order.id)
});
```

Webhook endpoint available at `/orders/webhook`.

---

## ✅ Example Success Response

**GET /api/products**
```json
{
  "total": 3,
  "page": 1,
  "totalPages": 1,
  "data": [
    {
      "id": 1,
      "name": "HP Envy 14",
      "price": 89999,
      "Brand": { "name": "HP" },
      "Categories": [{ "name": "Laptops" }]
    }
  ]
}
```

---

## 🧰 Project Structure

```
src/
├── app.js
├── models/
├── routes/
│   ├── admin.js
│   ├── auth.js
│   ├── customer.js
│   ├── product.js
│   ├── store.js
│   └── order.js
└── middleware/
    └── auth.js
```

---

## 🧾 License

This project is part of a **technical assessment** and provided for educational and demonstration purposes only.

---

## 👨‍💻 Author

**Your Name Here**  
💼 Full Stack Developer — React | Django | Flask | Node.js  
📧 your.email@example.com  
🌐 [LinkedIn Profile](https://linkedin.com/in/yourprofile)
