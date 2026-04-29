const asyncHandler = require('express-async-handler');
const Goal = require('../models/Goal');

// @desc    Get all goals for user
// @route   GET /api/goals
// @access  Private
exports.getGoals = asyncHandler(async (req, res) => {
  const { completed } = req.query;
  const query = { user: req.user._id };
  if (completed !== undefined) query.isCompleted = completed === 'true';

  const goals = await Goal.find(query).sort({ createdAt: -1 });
  res.status(200).json({ success: true, count: goals.length, data: goals });
});

// @desc    Create goal
// @route   POST /api/goals
// @access  Private
exports.createGoal = asyncHandler(async (req, res) => {
  req.body.user = req.user._id;
  const goal = await Goal.create(req.body);
  res.status(201).json({ success: true, data: goal });
});

// @desc    Update goal progress
// @route   PUT /api/goals/:id
// @access  Private
exports.updateGoal = asyncHandler(async (req, res) => {
  let goal = await Goal.findOne({ _id: req.params.id, user: req.user._id });
  if (!goal) {
    res.status(404);
    throw new Error('Goal not found');
  }

  // Auto-complete if target reached
  if (req.body.current !== undefined && req.body.current >= goal.target) {
    req.body.isCompleted = true;
    req.body.completedAt = new Date();
  }

  goal = await Goal.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  res.status(200).json({ success: true, data: goal });
});

// @desc    Delete goal
// @route   DELETE /api/goals/:id
// @access  Private
exports.deleteGoal = asyncHandler(async (req, res) => {
  const goal = await Goal.findOne({ _id: req.params.id, user: req.user._id });
  if (!goal) {
    res.status(404);
    throw new Error('Goal not found');
  }
  await goal.deleteOne();
  res.status(200).json({ success: true, message: 'Goal deleted' });
});
