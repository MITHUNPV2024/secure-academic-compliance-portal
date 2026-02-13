const mongoose = require('mongoose');

const complianceCategorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    enum: ['Attendance', 'Assignment', 'Exam', 'Discipline'],
    unique: true
  },
  description: {
    type: String,
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('ComplianceCategory', complianceCategorySchema);
