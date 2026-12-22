const mongoose = require('mongoose');
const { Schema } = mongoose;

const MemberSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User' },
  name: { type: String, trim: true },
  firstName: { type: String, trim: true },
  lastName: { type: String, trim: true },
  email: { type: String, index: true, unique: true, sparse: true, trim: true },
  memberNumber: { type: String, index: true, unique: true, required: true, trim: true },
  memberId: { type: String, index: true, unique: true, trim: true },
  phone: { type: String, trim: true },
  address: {
    street: { type: String, trim: true },
    city: { type: String, trim: true },
    state: { type: String, trim: true },
    postalCode: { type: String, trim: true },
  },
  membershipType: { type: String, enum: ['Standard', 'Premium', 'Student', 'Senior'], default: 'Standard' },
  dateOfBirth: { type: Date },
  joinedAt: { type: Date, default: Date.now },
  isActive: { type: Boolean, default: true },
  outstandingFines: { type: Number, default: 0, min: 0 },
  loans: [{ type: Schema.Types.ObjectId, ref: 'Loan' }],
}, {
  timestamps: true,
});

MemberSchema.virtual('fullName').get(function() {
  return [this.firstName, this.lastName].filter(Boolean).join(' ');
});

MemberSchema.methods.canBorrow = function() {
  return this.isActive && this.outstandingFines === 0;
};

module.exports = mongoose.model('Member', MemberSchema);
