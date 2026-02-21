const express = require('express');
const cookieParse = require('cookie-parser');
const cors = require('cors');
const connectDB = require('./config/db');
const authRouter = require('./routes/auth/authRouter')
const adminProductsRouter = require('./routes/admin/productsRoute')
const shopingProductsRouter = require('./routes/shoping/productsRoute')

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to database
connectDB();

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'DELETE', 'PUT'],
  allowedHeaders: [
    'Content-Type',
    'Authorization',
    'Cache-Control',
    'Expires',
    'Pragma'
  ],
  credentials: true
}));

app.use(cookieParse());
app.use(express.json());

app.use('/api/auth', authRouter)
app.use('/api/admin/products', adminProductsRouter)
app.use('/api/shoping/products', shopingProductsRouter)

// Routes

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
