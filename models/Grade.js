const mongoose = require('mongoose');

const gradeSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  subject: { type: String, required: true },
  score: { type: Number, required: true },
  term: { type: String, required: true } // e.g., "Midterm", "Final"
}, { timestamps: true });

module.exports = mongoose.model('Grade', gradeSchema);