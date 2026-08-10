const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const mongoose = require('mongoose');

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Connect DB
const dbURI = process.env.MONGO_URI || 'mongodb://localhost:27017/school_db';
mongoose.connect(dbURI)
  .then(() => console.log('MongoDB is connected successfully!'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Routes
const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

// Core Features Routes
app.use('/api/classes', require('./routes/classRoutes'));
app.use('/api/attendance', require('./routes/attendanceRoutes'));
app.use('/api/grades', require('./routes/gradeRoutes'));
app.use('/api/students', require('./routes/studentRoutes'));

// Root Route
app.get('/', (req, res) => {
  res.send('School Management System API is running...');
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server-ku wuxuu ka shaqaynayaa Port: ${PORT}`);
});