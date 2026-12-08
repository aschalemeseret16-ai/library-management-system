const Fine = require('../models/Fine');

// Get all fines
const getAllFines = async (req, res) => {
  try {
    const fines = await Fine.find()
      .populate('member')
      .populate('loan')
      .sort('-createdAt');
    res.json(fines);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get fines by member
const getFinesByMember = async (req, res) => {
  try {
    const { memberId } = req.params;
    const fines = await Fine.find({ member: memberId })
      .populate('loan')
      .sort('-createdAt');
    res.json(fines);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get fine by ID
const getFineById = async (req, res) => {
  try {
    const fine = await Fine.findById(req.params.id)
      .populate('member')
      .populate('loan');
    if (!fine) return res.status(404).json({ error: 'Fine not found' });
    res.json(fine);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create fine
const createFine = async (req, res) => {
  try {
    const { loan, member, amount, reason } = req.body;

    if (!loan || !member || !amount || !reason) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const fine = new Fine({
      loan,
      member,
      amount,
      reason,
      status: 'unpaid',
    });

    await fine.save();
    res.status(201).json(fine);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update fine status
const updateFineStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const fine = await Fine.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate('member').populate('loan');

    if (!fine) return res.status(404).json({ error: 'Fine not found' });
    res.json(fine);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Waive fine
const waiveFine = async (req, res) => {
  try {
    const { notes } = req.body;
    const fine = await Fine.findByIdAndUpdate(
      req.params.id,
      {
        status: 'waived',
        waivedAt: new Date(),
        waivedBy: req.user._id,
        notes,
      },
      { new: true }
    ).populate('member').populate('loan');

    if (!fine) return res.status(404).json({ error: 'Fine not found' });
    res.json(fine);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete fine
const deleteFine = async (req, res) => {
  try {
    const fine = await Fine.findByIdAndDelete(req.params.id);
    if (!fine) return res.status(404).json({ error: 'Fine not found' });
    res.json({ message: 'Fine deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getAllFines,
  getFinesByMember,
  getFineById,
  createFine,
  updateFineStatus,
  waiveFine,
  deleteFine,
};
