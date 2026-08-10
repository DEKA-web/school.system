const mongoose = require('mongoose');

const classSchema = new mongoose.Schema({
  className: { type: String, required: true }, // e.g., "Grade 10A"
  section: { type: String },
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Class', classSchema);