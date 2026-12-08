const mongoose = require('mongoose');

const LoanSchema = new mongoose.Schema({
  book: { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true },
  member: { type: mongoose.Schema.Types.ObjectId, ref: 'Member', required: true },
  issuedAt: { type: Date, default: Date.now, required: true },
  dueDate: { type: Date, required: true },
  dueAt: { type: Date }, // Keep for backward compatibility
  returnedAt: { type: Date },
  status: {
    type: String,
    enum: ['issued', 'returned', 'overdue', 'lost'],
    default: 'issued',
  },
  issuedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  processedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  fineAmount: { type: Number, default: 0, min: 0 },
  notes: { type: String, trim: true },
}, {
  timestamps: true,
});

LoanSchema.virtual('isOverdue').get(function() {
  if (this.returnedAt) return false;
  return this.dueAt < new Date();
});

LoanSchema.methods.markReturned = function(returnDate = new Date()) {
  this.returnedAt = returnDate;
  this.status = 'returned';
};

LoanSchema.methods.calculateFine = function({ dailyRate = 1 } = {}) {
  if (this.returnedAt || !this.dueAt) return 0;
  const now = new Date();
  const overdueMs = now - this.dueAt;
  if (overdueMs <= 0) return 0;
  const daysOverdue = Math.ceil(overdueMs / (1000 * 60 * 60 * 24));
  this.fineAmount = daysOverdue * dailyRate;
  this.status = 'overdue';
  return this.fineAmount;
};

module.exports = mongoose.model('Loan', LoanSchema);
