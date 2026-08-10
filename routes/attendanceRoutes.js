const express = require('express');
const router = express.Router();
const { markAttendance, getAttendance } = require('../controllers/attendanceController');
const auth = require('../middleware/middleware/authMiddleware');
router.post('/', auth, markAttendance);
router.get('/', auth, getAttendance);

module.exports = router;