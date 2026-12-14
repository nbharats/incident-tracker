const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema(
  { text: { type: String, required: true, trim: true, maxlength: 500 } },
  { timestamps: true }
);

module.exports = mongoose.model('Incident', new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, trim: true, maxlength: 2000 },
  severity: { type: String, enum: ['Low', 'Medium', 'High', 'Critical'], default: 'Low' },
  status: { type: String, enum: ['Open', 'Investigating', 'Resolved'], default: 'Open' },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  notes: [noteSchema],
}, { timestamps: true }));
