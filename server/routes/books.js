const express = require("express");
const router = express.Router();

const Book = require("../models/Book");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.get(
  "/",
  authMiddleware,
  roleMiddleware("admin", "staff", "member"),
  async (req, res) => {
    try {
      const query = {};

      if (req.query.title) {
        query.title = new RegExp(req.query.title, "i");
      }

      const books = await Book.find(query).limit(200);

      res.json(books);
    } catch (err) {
      res.status(500).json({
        error: "Failed to fetch books",
      });
    }
  }
);

router.get(
  "/:id",
  authMiddleware,
  roleMiddleware("admin", "staff", "member"),
  async (req, res) => {
    try {
      const book = await Book.findById(req.params.id);

      if (!book) {
        return res.status(404).json({
          error: "Book not found",
        });
      }

      res.json(book);
    } catch (err) {
      res.status(400).json({
        error: "Invalid book id",
      });
    }
  }
);

router.post(
  "/",
  authMiddleware,
  roleMiddleware("admin", "staff"),
  async (req, res) => {
    try {
      const payload = req.body;

      if (
        typeof payload.copiesTotal === "number" &&
        payload.copiesAvailable == null
      ) {
        payload.copiesAvailable = payload.copiesTotal;
      }

      const book = new Book(payload);

      await book.save();

      res.status(201).json(book);
    } catch (err) {
      res.status(400).json({
        error: err.message,
      });
    }
  }
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("admin", "staff"),
  async (req, res) => {
    try {
      const book = await Book.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
          runValidators: true,
        }
      );

      if (!book) {
        return res.status(404).json({
          error: "Book not found",
        });
      }

      res.json(book);
    } catch (err) {
      res.status(400).json({
        error: err.message,
      });
    }
  }
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  async (req, res) => {
    try {
      const book = await Book.findByIdAndDelete(req.params.id);

      if (!book) {
        return res.status(404).json({
          error: "Book not found",
        });
      }

      res.json({
        success: true,
      });
    } catch (err) {
      res.status(400).json({
        error: "Invalid book id",
      });
    }
  }
);

module.exports = router;