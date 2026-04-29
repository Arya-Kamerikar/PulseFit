const asyncHandler = require('express-async-handler');
const ActivityLog = require('../models/ActivityLog');

// @desc    Get activity logs (range)
// @route   GET /api/activity
// @access  Private
exports.getActivityLogs = asyncHandler(async (req, res) => {
  const { days = 7 } = req.query;
  const since = new Date();
  since.setDate(since.getDate() - parseInt(days));

  const logs = await ActivityLog.find({
    user: req.user._id,
    date: { $gte: since },
  }).sort({ date: -1 });

  res.status(200).json({ success: true, count: logs.length, data: logs });
});

// @desc    Get today's activity log
// @route   GET /api/activity/today
// @access  Private
exports.getTodayLog = asyncHandler(async (req, res) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let log = await ActivityLog.findOne({ user: req.user._id, date: today });
  if (!log) {
    log = await ActivityLog.create({ user: req.user._id, date: today });
  }
  res.status(200).json({ success: true, data: log });
});

// @desc    Upsert today's activity log
// @route   PUT /api/activity/today
// @access  Private
exports.updateTodayLog = asyncHandler(async (req, res) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const log = await ActivityLog.findOneAndUpdate(
    { user: req.user._id, date: today },
    { ...req.body, user: req.user._id, date: today },
    { new: true, upsert: true, runValidators: true }
  );

  res.status(200).json({ success: true, data: log });
});

// @desc    Get weekly summary
// @route   GET /api/activity/summary
// @access  Private
exports.getWeeklySummary = asyncHandler(async (req, res) => {
  const since = new Date();
  since.setDate(since.getDate() - 7);

  const logs = await ActivityLog.find({ user: req.user._id, date: { $gte: since } });

  const summary = logs.reduce(
    (acc, log) => {
      acc.totalSteps        += log.steps || 0;
      acc.totalCalories     += log.caloriesBurned || 0;
      acc.totalActiveMin    += log.activeMinutes || 0;
      acc.totalDistance     += log.distance || 0;
      acc.avgHeartRate      += log.heartRate?.avg || 0;
      return acc;
    },
    { totalSteps: 0, totalCalories: 0, totalActiveMin: 0, totalDistance: 0, avgHeartRate: 0 }
  );

  if (logs.length > 0) {
    summary.avgHeartRate = Math.round(summary.avgHeartRate / logs.length);
  }

  res.status(200).json({ success: true, data: summary });
});
