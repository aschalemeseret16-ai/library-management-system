const Loan = require('../models/Loan');
const Fine = require('../models/Fine');
const Book = require('../models/Book');
const Member = require('../models/Member');

// Checkout book (issue loan)
const checkoutBook = async (req, res) => {
  try {
    const { bookId, memberId, dueDate } = req.body;

    if (!bookId || !memberId || !dueDate) {
      return res.status(400).json({ error: 'Book ID, Member ID, and due date are required' });
    }

    const book = await Book.findById(bookId);
    if (!book) return res.status(404).json({ error: 'Book not found' });

    if (book.copiesAvailable <= 0) {
      return res.status(400).json({ error: 'No copies available' });
    }

    const member = await Member.findById(memberId);
    if (!member) return res.status(404).json({ error: 'Member not found' });

    // Create loan record
    const loan = new Loan({
      book: bookId,
      member: memberId,
      issuedAt: new Date(),
      dueDate: new Date(dueDate),
      status: 'issued',
      issuedBy: req.user._id,
    });

    await loan.save();

    // Update book availability
    book.copiesAvailable -= 1;
    await book.save();

    res.status(201).json(loan);
  } catch (error) {
    console.error('Error checking out book:', error);
    res.status(500).json({ error: error.message });
  }
};

// Return book
const returnBook = async (req, res) => {
  try {
    const { loanId } = req.params;
    const { condition, notes } = req.body;

    const loan = await Loan.findById(loanId).populate('book');
    if (!loan) return res.status(404).json({ error: 'Loan not found' });

    if (loan.status !== 'issued') {
      return res.status(400).json({ error: 'Loan is not currently issued' });
    }

    // Calculate fine if overdue
    const today = new Date();
    let fineAmount = 0;

    if (today > loan.dueDate) {
      const daysOverdue = Math.ceil((today - loan.dueDate) / (1000 * 60 * 60 * 24));
      fineAmount = daysOverdue * 0.50; // $0.50 per day
    }

    // Update loan
    loan.returnedAt = today;
    loan.status = 'returned';
    loan.processedBy = req.user._id;
    loan.notes = notes;
    await loan.save();

    // Increase book availability
    loan.book.copiesAvailable += 1;
    await loan.book.save();

    // Create fine if applicable
    if (fineAmount > 0) {
      const fine = new Fine({
        loan: loanId,
        member: loan.member,
        amount: fineAmount,
        reason: `Late return - ${Math.ceil((today - loan.dueDate) / (1000 * 60 * 60 * 24))} days overdue`,
        status: 'unpaid',
      });
      await fine.save();
    }

    res.json({
      loan,
      fine: fineAmount > 0 ? { amount: fineAmount, status: 'unpaid' } : null,
    });
  } catch (error) {
    console.error('Error returning book:', error);
    res.status(500).json({ error: error.message });
  }
};

// Get member search
const searchMembers = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) return res.status(400).json({ error: 'Search query required' });

    const members = await Member.find({
      $or: [
        { name: { $regex: q, $options: 'i' } },
        { email: { $regex: q, $options: 'i' } },
        { memberId: { $regex: q, $options: 'i' } },
      ],
    }).limit(10);

    res.json(members);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  checkoutBook,
  returnBook,
  searchMembers,
};
