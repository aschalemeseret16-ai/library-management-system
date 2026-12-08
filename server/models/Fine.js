const mongoose = require('mongoose');

const FineSchema = new mongoose.Schema({
  loan: { type: mongoose.Schema.Types.ObjectId, ref: 'Loan', required: true },
  member: { type: mongoose.Schema.Types.ObjectId, ref: 'Member', required: true },
  amount: { type: Number, required: true, min: 0 },
  reason: { type: String, required: true },
  status: { type: String, enum: ['unpaid', 'paid', 'waived'], default: 'unpaid' },
  paidAt: { type: Date },
  waivedAt: { type: Date },
  waivedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  notes: { type: String },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Fine', FineSchema);
