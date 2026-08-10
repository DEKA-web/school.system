const Attendance = require('../models/Attendance');

exports.markAttendance = async (req, res) => {
  try {
    const { student, date, status } = req.body;
    const attendance = await Attendance.create({ student, date, status });
    res.status(201).json(attendance);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAttendance = async (req, res) => {
  try {
    const records = await Attendance.find().populate('student', 'name email');
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};