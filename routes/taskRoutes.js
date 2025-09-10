const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const { authenticateToken, authorizeRoles } = require('../middleware/authMiddleware');

// Create a task
router.post('/', authenticateToken, taskController.createTask);
// Get own tasks
router.get('/my', authenticateToken, taskController.getMyTasks);
// Get all tasks (admin only)
router.get('/all', authenticateToken, authorizeRoles('admin'), taskController.getAllTasks);
// Update own task
router.put('/:id', authenticateToken, taskController.updateTask);
// Delete own task
router.delete('/:id', authenticateToken, taskController.deleteTask);

module.exports = router;
