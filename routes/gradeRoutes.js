const express = require('express');
const router = express.Router();
const { addGrade, getGrades } = require('../controllers/gradeController');
const auth = require('../middleware/middleware/authMiddleware');
router.post('/', auth, addGrade);
router.get('/', auth, getGrades);

module.exports = router;