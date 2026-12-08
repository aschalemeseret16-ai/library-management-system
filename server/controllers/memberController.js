const Member = require('../models/Member');
const User = require('../models/User');
const Loan = require('../models/Loan');
const Fine = require('../models/Fine');
const Book = require('../models/Book');

// Get profile for logged-in member
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const member = await Member.findOne({ user: req.user._id });

    res.json({
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
      member,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update member profile
const updateProfile = async (req, res) => {
  try {
    const { phone, address, membershipType } = req.body;

    const member = await Member.findOneAndUpdate(
      { user: req.user._id },
      { phone, address, membershipType },
      { new: true }
    );

    res.json(member);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get member's loans
const getMyLoans = async (req, res) => {
  try {
    const member = await Member.findOne({ user: req.user._id });
    if (!member) return res.status(404).json({ error: 'Member profile not found' });

    const loans = await Loan.find({ member: member._id })
      .populate('book')
      .sort('-issuedAt');

    res.json(loans);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get loan details
const getLoanDetails = async (req, res) => {
  try {
    const member = await Member.findOne({ user: req.user._id });
    const loan = await Loan.findById(req.params.loanId)
      .populate('book')
      .populate('issuedBy', 'username');

    if (!loan || loan.member.toString() !== member._id.toString()) {
      return res.status(404).json({ error: 'Loan not found' });
    }

    res.json(loan);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get member's fines
const getMyFines = async (req, res) => {
  try {
    const member = await Member.findOne({ user: req.user._id });
    if (!member) return res.status(404).json({ error: 'Member profile not found' });

    const fines = await Fine.find({ member: member._id })
      .populate('loan')
      .sort('-createdAt');

    res.json(fines);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Pay fine
const payFine = async (req, res) => {
  try {
    const fine = await Fine.findById(req.params.fineId);
    if (!fine) return res.status(404).json({ error: 'Fine not found' });

    if (fine.status === 'paid') {
      return res.status(400).json({ error: 'Fine already paid' });
    }

    fine.status = 'paid';
    fine.paidAt = new Date();
    await fine.save();

    res.json(fine);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Search books
const searchBooks = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) return res.status(400).json({ error: 'Search query required' });

    const books = await Book.find({
      $or: [
        { title: { $regex: q, $options: 'i' } },
        { authors: { $regex: q, $options: 'i' } },
        { isbn: { $regex: q, $options: 'i' } },
      ],
    }).limit(20);

    res.json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get book details
const getBookDetails = async (req, res) => {
  try {
    const book = await Book.findById(req.params.bookId);
    if (!book) return res.status(404).json({ error: 'Book not found' });
    res.json(book);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get book catalog with filters
const getCatalog = async (req, res) => {
  try {
    const { category, page = 1, limit = 20 } = req.query;
    const filter = {};

    if (category) {
      filter.categories = category;
    }

    const skip = (page - 1) * limit;

    const books = await Book.find(filter)
      .skip(skip)
      .limit(parseInt(limit))
      .sort('-createdAt');

    const total = await Book.countDocuments(filter);

    res.json({
      books,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const listMembers = async (req, res) => {
  try {
    const query = {};
    if (req.query.name) {
      query.$or = [
        { firstName: new RegExp(req.query.name, 'i') },
        { lastName: new RegExp(req.query.name, 'i') },
      ];
    }
    const members = await Member.find(query).limit(200);
    res.json(members);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch members' });
  }
};

const getMemberById = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    if (!member) return res.status(404).json({ error: 'Member not found' });
    res.json(member);
  } catch (err) {
    res.status(400).json({ error: 'Invalid member id' });
  }
};

const createMember = async (req, res) => {
  try {
    const member = new Member(req.body);
    await member.save();
    res.status(201).json(member);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const updateMember = async (req, res) => {
  try {
    const member = await Member.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!member) return res.status(404).json({ error: 'Member not found' });
    res.json(member);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const deleteMember = async (req, res) => {
  try {
    const member = await Member.findByIdAndDelete(req.params.id);
    if (!member) return res.status(404).json({ error: 'Member not found' });
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: 'Invalid member id' });
  }
};

module.exports = {
  // CRUD operations
  listMembers,
  getMemberById,
  createMember,
  updateMember,
  deleteMember,
  // Member-specific operations
  getProfile,
  updateProfile,
  getMyLoans,
  getLoanDetails,
  getMyFines,
  payFine,
  searchBooks,
  getBookDetails,
  getCatalog,
};
