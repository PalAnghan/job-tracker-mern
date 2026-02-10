import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import authMiddleware from "./middleware/authMiddleware.js";
import jobRoutes from "./routes/job.js";
import findJobsRoute from "./routes/findJobs.js";

dotenv.config();

const app = express();

// export default router;


app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/find-jobs", findJobsRoute);

app.get("/", (req, res) => {
  res.send("API running...");
});

app.get("/api/protected", authMiddleware, (req, res) => {
  res.json({
    message: "Access granted",
    userId: req.user.userId
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
