require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get('/', (req, res) => {
  res.json({
    message: '✅ E-commerce Backend running successfully on port 5000',
    status: 'Server is working!',
    endpoints: {
      auth: '/api/auth/register, /api/auth/login',
      products: '/api/products',
      cart: '/api/cart',
      wishlist: '/api/wishlist',
      orders: '/api/orders'
    },
    documentation: '/api-docs (requires MongoDB connection)'
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ E-commerce Backend running successfully on port ${PORT}`);
  console.log('📝 Note: Start MongoDB to use full functionality');
});