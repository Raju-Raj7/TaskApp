import express from "express";
import Task from "../models/Task.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// All routes protected
router.use(protect);

//  Get all tasks (for logged-in user)
router.get("/", async (req, res) => {
  const tasks = await Task.find({ userId: req.user });
  res.json(tasks);
});

//  Create new task
router.post("/", async (req, res) => {
  const { title, description, status, deadline } = req.body;
  const newTask = await Task.create({
    title,
    description,
    status,
    deadline,
    userId: req.user,
  });
  res.status(201).json(newTask);
});

//  Update task
router.put("/:id", async (req, res) => {
  const { title, description, status, deadline } = req.body;
  const updatedTask = await Task.findOneAndUpdate(
    { _id: req.params.id, userId: req.user },
    { title, description, status, deadline },
    { new: true }
  );
  res.json(updatedTask);
});

//  Delete task
router.delete("/:id", async (req, res) => {
  await Task.findOneAndDelete({ _id: req.params.id, userId: req.user });
  res.json({ message: "Task deleted successfully" });
});

export default router;
