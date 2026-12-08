const express = require("express");
const router = express.Router();

const Member = require("../models/Member");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.get(
  "/",
  authMiddleware,
  roleMiddleware("admin", "staff"),
  async (req, res) => {
    try {
      const query = {};

      if (req.query.name) {
        query.$or = [
          { firstName: new RegExp(req.query.name, "i") },
          { lastName: new RegExp(req.query.name, "i") },
        ];
      }

      const members = await Member.find(query).limit(200);

      res.json(members);
    } catch (err) {
      res.status(500).json({
        error: "Failed to fetch members",
      });
    }
  }
);

router.get(
  "/:id",
  authMiddleware,
  roleMiddleware("admin", "staff"),
  async (req, res) => {
    try {
      const member = await Member.findById(req.params.id);

      if (!member) {
        return res.status(404).json({
          error: "Member not found",
        });
      }

      res.json(member);
    } catch {
      res.status(400).json({
        error: "Invalid member id",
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
      const member = new Member(req.body);

      await member.save();

      res.status(201).json(member);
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
      const member = await Member.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
          runValidators: true,
        }
      );

      if (!member) {
        return res.status(404).json({
          error: "Member not found",
        });
      }

      res.json(member);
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
      const member = await Member.findByIdAndDelete(req.params.id);

      if (!member) {
        return res.status(404).json({
          error: "Member not found",
        });
      }

      res.json({
        success: true,
      });
    } catch {
      res.status(400).json({
        error: "Invalid member id",
      });
    }
  }
);

module.exports = router;