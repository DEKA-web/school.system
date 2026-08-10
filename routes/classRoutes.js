const express = require('express');
const router = express.Router();
const { createClass, getClasses, updateClass, deleteClass } = require('../controllers/classController');
const auth = require('../middleware/middleware/authMiddleware');
router.post('/', auth, createClass);
router.get('/', auth, getClasses);
router.put('/:id', auth, updateClass);
router.delete('/:id', auth, deleteClass);

module.exports = router;