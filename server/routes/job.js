import express from "express";
import Job from "../models/job.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// CREATE JOB
router.post("/", authMiddleware, async (req, res) => {
  try {
    const job = await Job.create({
      ...req.body,
      createdBy: req.user.userId,
    });

    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET MY JOBS
router.get("/", authMiddleware, async (req, res) => {
  try {
    const jobs = await Job.find({ createdBy: req.user.userId });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// UPDATE JOB
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const job = await Job.findOneAndUpdate(
      { _id: req.params.id, createdBy: req.user.userId },
      req.body,
      { new: true }
    );

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE JOB
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const job = await Job.findOneAndDelete({
      _id: req.params.id,
      createdBy: req.user.userId,
    });

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.json({ message: "Job deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
