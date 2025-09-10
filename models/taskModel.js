const db = require('./db');

const createTask = async (title, description, status, userId) => {
  const [result] = await db.execute(
    'INSERT INTO tasks (title, description, status, user_id) VALUES (?, ?, ?, ?)',
    [title, description, status, userId]
  );
  return result.insertId;
};

const getTasksByUser = async (userId) => {
  const [rows] = await db.execute('SELECT * FROM tasks WHERE user_id = ?', [userId]);
  return rows;
};

const getTaskById = async (taskId) => {
  const [rows] = await db.execute('SELECT * FROM tasks WHERE id = ?', [taskId]);
  return rows[0];
};

const updateTask = async (taskId, title, description, status) => {
  await db.execute(
    'UPDATE tasks SET title = ?, description = ?, status = ? WHERE id = ?',
    [title, description, status, taskId]
  );
};

const deleteTask = async (taskId) => {
  await db.execute('DELETE FROM tasks WHERE id = ?', [taskId]);
};

module.exports = {
  createTask,
  getTasksByUser,
  getTaskById,
  updateTask,
  deleteTask,
};
