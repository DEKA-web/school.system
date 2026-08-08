const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const mongoose = require('mongoose');

// 1. Soo qaado variables-ka .env ka hor wax kasta
dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// 2. Xiriirinta MongoDB (Fall-back string ayaa ku jirta si eero uga hortagto)
const dbURI = process.env.MONGO_URI || 'mongodb://localhost:27017/school_db';

mongoose.connect(dbURI)
  .then(() => console.log('MongoDB is connected successfully!'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Test Route
app.get('/', (req, res) => {
  res.send('School Management System API is running...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server-ku wuxuu ka shaqaynayaa Port: ${PORT}`);
});