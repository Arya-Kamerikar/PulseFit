const express = require('express');
const router = express.Router();
const { getActivityLogs, getTodayLog, updateTodayLog, getWeeklySummary } = require('../controllers/activityController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/summary', getWeeklySummary);
router.route('/today').get(getTodayLog).put(updateTodayLog);
router.get('/', getActivityLogs);

module.exports = router;
