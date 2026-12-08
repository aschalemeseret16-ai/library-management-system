const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  authors: { type: [String], default: [] },
  isbn: { type: String, index: true, unique: true, sparse: true, trim: true },
  publisher: { type: String, trim: true },
  year: { type: Number },
  copiesTotal: { type: Number, default: 1, min: 0 },
  copiesAvailable: { type: Number, default: 1, min: 0 },
  categories: { type: [String], default: [] },
  location: { type: String },
}, {
  timestamps: true,
});

BookSchema.methods.isAvailable = function() {
  return this.copiesAvailable > 0;
};

module.exports = mongoose.model('Book', BookSchema);
