# E-Commerce Backend System

A complete backend server for an E-commerce platform with user authentication, product management, cart/wishlist functionality, order system, and Razorpay payment integration.

## 🚀 Features

- **User Authentication** - JWT-based registration and login
- **Product Management** - CRUD operations for products (Admin only)
- **Shopping Cart** - Add, view, and remove items
- **Wishlist** - Save favorite products
- **Order System** - Place orders and view history
- **Payment Integration** - Razorpay test mode integration
- **API Documentation** - Auto-generated Swagger docs

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (JSON Web Token)
- **Payment:** Razorpay (Test mode)
- **Documentation:** Swagger UI

## 📦 Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with your configuration:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_jwt_secret_key_here
RAZORPAY_KEY_ID=your_test_key_id
RAZORPAY_KEY_SECRET=your_test_key_secret
```

4. Start the server:
```bash
npm start
# or for development
npm run dev
```

## 📚 API Documentation

Visit `http://localhost:5000/api-docs` for interactive Swagger documentation.

## 🔗 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart/add/:productId` - Add to cart
- `DELETE /api/cart/remove/:productId` - Remove from cart

### Wishlist
- `GET /api/wishlist` - Get user wishlist
- `POST /api/wishlist/add/:productId` - Add to wishlist
- `DELETE /api/wishlist/remove/:productId` - Remove from wishlist

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get order history
- `GET /api/orders/:id` - Get order by ID
- `POST /api/orders/payment/create` - Create payment order
- `POST /api/orders/payment/verify` - Verify payment

## 🔐 Authentication

Include JWT token in Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## 💳 Payment Integration

The system uses Razorpay in test mode. Configure your test keys in the `.env` file.

## 🏗️ Project Structure

```
ecommerce-backend/
├── src/
│   ├── config/db.js
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   └── utils/
├── .env
├── server.js
└── package.json
```

## 🚀 Getting Started

1. Start MongoDB service
2. Run `npm install`
3. Configure `.env` file
4. Run `npm start`
5. Visit `http://localhost:5000` to confirm server is running
6. Check API docs at `http://localhost:5000/api-docs`

## 📝 License

MIT License