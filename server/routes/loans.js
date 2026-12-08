const express = require("express");
const router = express.Router();

const Loan = require("../models/Loan");
const Book = require("../models/Book");
const Member = require("../models/Member");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

/*
Roles:

Admin:
- View Loans
- Add Loans
- Update Loans
- Delete Loans

Staff:
- View Loans
- Add Loans
- Update Loans

Member:
- No Access
*/


// GET ALL LOANS
router.get(
  "/",
  authMiddleware,
  roleMiddleware("admin", "staff"),
  async (req, res) => {
    try {
      const query = {};

      if (req.query.status) {
        query.status = req.query.status;
      }

      const loans = await Loan.find(query)
        .populate("book")
        .populate("member")
        .limit(200);

      res.json(loans);
    } catch (err) {
      res.status(500).json({
        error: "Failed to fetch loans",
      });
    }
  }
);


// GET SINGLE LOAN
router.get(
  "/:id",
  authMiddleware,
  roleMiddleware("admin", "staff"),
  async (req, res) => {
    try {
      const loan = await Loan.findById(req.params.id)
        .populate("book")
        .populate("member");

      if (!loan) {
        return res.status(404).json({
          error: "Loan not found",
        });
      }

      res.json(loan);
    } catch (err) {
      res.status(400).json({
        error: "Invalid loan id",
      });
    }
  }
);


// CREATE LOAN
router.post(
  "/",
  authMiddleware,
  roleMiddleware("admin", "staff"),
  async (req, res) => {
    try {
      const { member, book, issuedAt, dueAt } = req.body;

      const selectedBook = await Book.findById(book);
      if (!selectedBook) {
        return res.status(404).json({ error: "Book not found" });
      }
      if ((selectedBook.copiesAvailable ?? 0) < 1) {
        return res.status(400).json({ error: "Book is not available" });
      }

      const selectedMember = await Member.findById(member);
      if (!selectedMember) {
        return res.status(404).json({ error: "Member not found" });
      }

      const loan = new Loan({ member, book, issuedAt, dueAt });
      await loan.save();

      selectedBook.copiesAvailable = Math.max((selectedBook.copiesAvailable ?? 0) - 1, 0);
      await selectedBook.save();

      res.status(201).json(await loan.populate("book").populate("member"));
    } catch (err) {
      res.status(400).json({
        error: err.message,
      });
    }
  }
);

// RETURN LOAN
router.put(
  "/:id/return",
  authMiddleware,
  roleMiddleware("admin", "staff"),
  async (req, res) => {
    try {
      const loan = await Loan.findById(req.params.id).populate("book");
      if (!loan) {
        return res.status(404).json({ error: "Loan not found" });
      }

      if (loan.status === "returned") {
        return res.json(loan);
      }

      loan.returnedAt = new Date();
      loan.status = "returned";
      await loan.save();

      if (loan.book) {
        const book = await Book.findById(loan.book._id || loan.book);
        if (book) {
          book.copiesAvailable = Math.min((book.copiesAvailable ?? 0) + 1, book.copiesTotal ?? (book.copiesAvailable ?? 0) + 1);
          await book.save();
        }
      }

      res.json(loan);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

// RENEW LOAN
router.put(
  "/:id/renew",
  authMiddleware,
  roleMiddleware("admin", "staff"),
  async (req, res) => {
    try {
      const loan = await Loan.findById(req.params.id);
      if (!loan) {
        return res.status(404).json({ error: "Loan not found" });
      }

      if (loan.status === "returned") {
        return res.status(400).json({ error: "Returned loans cannot be renewed" });
      }

      const due = new Date(loan.dueAt);
      due.setDate(due.getDate() + 7);
      loan.dueAt = due;
      if (loan.status === "overdue") {
        loan.status = "issued";
      }

      await loan.save();
      res.json(loan);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);


// UPDATE LOAN
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("admin", "staff"),
  async (req, res) => {
    try {
      const loan = await Loan.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
          runValidators: true,
        }
      );

      if (!loan) {
        return res.status(404).json({
          error: "Loan not found",
        });
      }

      res.json(loan);
    } catch (err) {
      res.status(400).json({
        error: err.message,
      });
    }
  }
);


// DELETE LOAN
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  async (req, res) => {
    try {
      const loan = await Loan.findByIdAndDelete(req.params.id);

      if (!loan) {
        return res.status(404).json({
          error: "Loan not found",
        });
      }

      res.json({
        success: true,
      });
    } catch (err) {
      res.status(400).json({
        error: "Invalid loan id",
      });
    }
  }
);

module.exports = router;