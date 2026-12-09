import mongoose from 'mongoose';
import Task from '../models/task.js';

const sendTaskError = (res, error) => {
  if (error instanceof mongoose.Error.ValidationError) {
    return res.status(400).json({ message: error.message });
  }

  console.error('Task request failed:', error);
  return res.status(500).json({ message: 'Task request failed.' });
};

export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.auth.userId }).sort({ createdAt: -1 });
    return res.json({ data: tasks });
  } catch (error) {
    return sendTaskError(res, error);
  }
};

export const createTask = async (req, res) => {
  try {
    const { title, description, status, priority } = req.body ?? {};
    const task = await Task.create({
      userId: req.auth.userId,
      title,
      description,
      status,
      priority,
    });
    return res.status(201).json({ message: 'Task created successfully.', data: task });
  } catch (error) {
    return sendTaskError(res, error);
  }
};

export const updateTask = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid task ID.' });
  }

  try {
    const { title, description, status, priority } = req.body ?? {};
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.auth.userId },
      { title, description, status, priority },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!task) {
      return res.status(404).json({ message: 'Task not found.' });
    }

    return res.json({ message: 'Task updated successfully.', data: task });
  } catch (error) {
    return sendTaskError(res, error);
  }
};

export const deleteTask = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid task ID.' });
  }

  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      userId: req.auth.userId,
    });
    if (!task) {
      return res.status(404).json({ message: 'Task not found.' });
    }

    return res.json({ message: 'Task deleted successfully.' });
  } catch (error) {
    return sendTaskError(res, error);
  }
};