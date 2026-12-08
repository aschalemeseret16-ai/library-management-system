const User = require('../models/User');
const Member = require('../models/Member');
const Book = require('../models/Book');
const Loan = require('../models/Loan');
const Fine = require('../models/Fine');

// Get system statistics
const getStatistics = async (req, res) => {
  try {
    const totalMembers = await Member.countDocuments();
    const totalBooks = await Book.countDocuments();
    const totalUsers = await User.countDocuments();
    const activeLoans = await Loan.countDocuments({ status: 'issued' });
    const overdueLoans = await Loan.countDocuments({ status: 'overdue' });
    const pendingFines = await Fine.aggregate([
      { $match: { status: 'unpaid' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    res.json({
      totalMembers,
      totalBooks,
      totalUsers,
      activeLoans,
      overdueLoans,
      pendingFines: pendingFines[0]?.total || 0,
    });
  } catch (error) {
    console.error('Error fetching statistics:', error);
    res.status(500).json({ error: error.message });
  }
};

// Get all users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-passwordHash');
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get user by ID
const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-passwordHash');
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update user
const updateUser = async (req, res) => {
  try {
    const { username, email, role, isActive } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { username, email, role, isActive },
      { new: true }
    ).select('-passwordHash');
    
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete user
const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Deactivate user
const deactivateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    ).select('-passwordHash');
    
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get loans report
const getLoansReport = async (req, res) => {
  try {
    const { status, startDate, endDate } = req.query;
    const filter = {};
    
    if (status) filter.status = status;
    if (startDate || endDate) {
      filter.issuedAt = {};
      if (startDate) filter.issuedAt.$gte = new Date(startDate);
      if (endDate) filter.issuedAt.$lte = new Date(endDate);
    }

    const loans = await Loan.find(filter)
      .populate('book')
      .populate('member')
      .populate('issuedBy', 'username');
    
    res.json(loans);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get fines report
const getFinesReport = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = {};
    if (status) filter.status = status;

    const fines = await Fine.find(filter)
      .populate('member')
      .populate('loan');
    
    res.json(fines);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get members report
const getMembersReport = async (req, res) => {
  try {
    const { membershipType } = req.query;
    const filter = {};
    if (membershipType) filter.membershipType = membershipType;

    const members = await Member.find(filter);
    res.json(members);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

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

// Waive fine
const waiveFine = async (req, res) => {
  try {
    const { notes } = req.body;
    const fine = await Fine.findByIdAndUpdate(
      req.params.fineId,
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

module.exports = {
  getStatistics,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  deactivateUser,
  getLoansReport,
  getFinesReport,
  getMembersReport,
  getAllFines,
  waiveFine,
};
