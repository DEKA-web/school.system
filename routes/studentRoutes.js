const express = require('express');
const router = express.Router();
const { getStudents } = require('../controllers/studentController');
const auth = require('../middleware/middleware/authMiddleware');
router.get('/', auth, getStudents);

module.exports = router;