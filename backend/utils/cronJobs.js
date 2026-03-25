const cron = require('node-cron');
const Task = require('../models/Task');
const User = require('../models/User');

// This cron job checks every day at 8 AM for tasks that are due today or overdue
cron.schedule('0 8 * * *', async () => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tasks = await Task.find({
      dueDate: { $lte: new Date() },
      status: { $ne: 'Completed' }
    }).populate('user');

    for (const task of tasks) {
      if (task.user && task.user.email) {
        console.log(`[Cron] Sending reminder email to ${task.user.email} for task: "${task.title}"`);
      }
    }
  } catch (error) {
    console.error('Error in cron job:', error);
  }
});
