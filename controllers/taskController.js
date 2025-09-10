const taskModel = require('../models/taskModel');
const db = require('../models/db');

// Create a new task
const createTask = async (req, res) => {
  const { title, description, status } = req.body;
  const userId = req.user.id;
  if (!title) return res.status(400).json({ message: 'Title is required.' });
  const taskId = await taskModel.createTask(title, description, status || 'pending', userId);
  res.status(201).json({ message: 'Task created.', taskId });
};

// Get all tasks for the authenticated user
const getMyTasks = async (req, res) => {
  const userId = req.user.id;
  const tasks = await taskModel.getTasksByUser(userId);
  res.json(tasks);
};

// Get all tasks (admin only)
const getAllTasks = async (req, res) => {
  const [tasks] = await db.execute('SELECT * FROM tasks');
  res.json(tasks);
};

// Update a task (only own task)
const updateTask = async (req, res) => {
  const { id } = req.params;
  const { title, description, status } = req.body;
  const userId = req.user.id;
  const task = await taskModel.getTaskById(id);
  if (!task || task.user_id !== userId) {
    return res.status(404).json({ message: 'Task not found or unauthorized.' });
  }
  await taskModel.updateTask(id, title || task.title, description || task.description, status || task.status);
  res.json({ message: 'Task updated.' });
};

// Delete a task (only own task)
const deleteTask = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;
  const task = await taskModel.getTaskById(id);
  if (!task || task.user_id !== userId) {
    return res.status(404).json({ message: 'Task not found or unauthorized.' });
  }
  await taskModel.deleteTask(id);
  res.json({ message: 'Task deleted.' });
};

module.exports = {
  createTask,
  getMyTasks,
  getAllTasks,
  updateTask,
  deleteTask,
};
