const Grade = require('../models/Grade');

exports.addGrade = async (req, res) => {
  try {
    const grade = await Grade.create(req.body);
    res.status(201).json(grade);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getGrades = async (req, res) => {
  try {
    const grades = await Grade.find().populate('student', 'name email');
    res.json(grades);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};