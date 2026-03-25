const express = require('express');
const router = express.Router();
const { getTasks, createTask, updateTask, deleteTask, updateTaskStatus, getAnalytics, getTaskSuggestions } = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getTasks).post(protect, createTask);
router.route('/analytics').get(protect, getAnalytics);
router.route('/suggestions').get(protect, getTaskSuggestions);
router.route('/:id').put(protect, updateTask).delete(protect, deleteTask);
router.route('/:id/status').put(protect, updateTaskStatus);

module.exports = router;
