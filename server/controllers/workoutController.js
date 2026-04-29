const asyncHandler = require('express-async-handler');
const Workout = require('../models/Workout');

// @desc    Get all workouts for user
// @route   GET /api/workouts
// @access  Private
exports.getWorkouts = asyncHandler(async (req, res) => {
  const { limit = 20, page = 1, type, startDate, endDate } = req.query;
  const query = { user: req.user._id };

  if (type) query.type = type;
  if (startDate || endDate) {
    query.date = {};
    if (startDate) query.date.$gte = new Date(startDate);
    if (endDate)   query.date.$lte = new Date(endDate);
  }

  const skip = (parseInt(page) - 1) * parseInt(limit);
  const total = await Workout.countDocuments(query);
  const workouts = await Workout.find(query)
    .sort({ date: -1 })
    .skip(skip)
    .limit(parseInt(limit));

  res.status(200).json({
    success: true,
    count: workouts.length,
    total,
    pages: Math.ceil(total / parseInt(limit)),
    currentPage: parseInt(page),
    data: workouts,
  });
});

// @desc    Get single workout
// @route   GET /api/workouts/:id
// @access  Private
exports.getWorkout = asyncHandler(async (req, res) => {
  const workout = await Workout.findOne({ _id: req.params.id, user: req.user._id });
  if (!workout) {
    res.status(404);
    throw new Error('Workout not found');
  }
  res.status(200).json({ success: true, data: workout });
});

// @desc    Create workout
// @route   POST /api/workouts
// @access  Private
exports.createWorkout = asyncHandler(async (req, res) => {
  req.body.user = req.user._id;
  const workout = await Workout.create(req.body);
  res.status(201).json({ success: true, data: workout });
});

// @desc    Update workout
// @route   PUT /api/workouts/:id
// @access  Private
exports.updateWorkout = asyncHandler(async (req, res) => {
  let workout = await Workout.findOne({ _id: req.params.id, user: req.user._id });
  if (!workout) {
    res.status(404);
    throw new Error('Workout not found');
  }
  workout = await Workout.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  res.status(200).json({ success: true, data: workout });
});

// @desc    Delete workout
// @route   DELETE /api/workouts/:id
// @access  Private
exports.deleteWorkout = asyncHandler(async (req, res) => {
  const workout = await Workout.findOne({ _id: req.params.id, user: req.user._id });
  if (!workout) {
    res.status(404);
    throw new Error('Workout not found');
  }
  await workout.deleteOne();
  res.status(200).json({ success: true, message: 'Workout deleted' });
});

// @desc    Get workout stats summary
// @route   GET /api/workouts/stats
// @access  Private
exports.getWorkoutStats = asyncHandler(async (req, res) => {
  const stats = await Workout.aggregate([
    { $match: { user: req.user._id } },
    {
      $group: {
        _id: null,
        totalWorkouts:  { $sum: 1 },
        totalDuration:  { $sum: '$duration' },
        totalCalories:  { $sum: '$caloriesBurned' },
        totalDistance:  { $sum: { $ifNull: ['$distance', 0] } },
        avgDuration:    { $avg: '$duration' },
        avgCalories:    { $avg: '$caloriesBurned' },
      },
    },
  ]);

  const byType = await Workout.aggregate([
    { $match: { user: req.user._id } },
    { $group: { _id: '$type', count: { $sum: 1 }, totalCalories: { $sum: '$caloriesBurned' } } },
    { $sort: { count: -1 } },
  ]);

  res.status(200).json({
    success: true,
    data: {
      summary: stats[0] || {},
      byType,
    },
  });
});
