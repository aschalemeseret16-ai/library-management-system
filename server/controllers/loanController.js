const Loan = require('../models/Loan');

const listLoans = async (req, res) => {
  try {
    const query = {};
    if (req.query.status) query.status = req.query.status;
    const loans = await Loan.find(query)
      .populate('book')
      .populate('member')
      .limit(200);
    res.json(loans);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch loans' });
  }
};

const getLoanById = async (req, res) => {
  try {
    const loan = await Loan.findById(req.params.id)
      .populate('book')
      .populate('member');
    if (!loan) return res.status(404).json({ error: 'Loan not found' });
    res.json(loan);
  } catch (err) {
    res.status(400).json({ error: 'Invalid loan id' });
  }
};

const createLoan = async (req, res) => {
  try {
    const loan = new Loan(req.body);
    await loan.save();
    res.status(201).json(loan);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const updateLoan = async (req, res) => {
  try {
    const loan = await Loan.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!loan) return res.status(404).json({ error: 'Loan not found' });
    res.json(loan);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const deleteLoan = async (req, res) => {
  try {
    const loan = await Loan.findByIdAndDelete(req.params.id);
    if (!loan) return res.status(404).json({ error: 'Loan not found' });
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: 'Invalid loan id' });
  }
};

module.exports = {
  listLoans,
  getLoanById,
  createLoan,
  updateLoan,
  deleteLoan,
};
