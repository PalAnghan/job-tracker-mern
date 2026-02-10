import express from "express";
import Job from "../models/job.js";

const router = express.Router();

// GET /api/find-jobs?skill=react&location=vadodara
router.get("/", async (req, res) => {
  try {
    const { skill = "", location = "" } = req.query;

    const jobs = await Job.find({
      title: { $regex: skill, $options: "i" },
      location: { $regex: location, $options: "i" },
    });

    res.json(jobs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
