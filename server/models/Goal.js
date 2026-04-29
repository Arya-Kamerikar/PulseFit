const mongoose = require('mongoose');

const GoalSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    type: {
      type: String,
      required: true,
      enum: [
        'Daily Steps', 'Weekly Workouts', 'Calories Burned',
        'Active Minutes', 'Distance (km)', 'Sleep Hours', 'Weight Loss', 'Custom',
      ],
    },
    target: {
      type: Number,
      required: [true, 'Target value is required'],
      min: [0, 'Target must be positive'],
    },
    current: {
      type: Number,
      default: 0,
    },
    unit: { type: String, default: '' },
    period: {
      type: String,
      enum: ['daily', 'weekly', 'monthly', 'one-time'],
      default: 'daily',
    },
    startDate: { type: Date, default: Date.now },
    endDate:   { type: Date, default: null },
    isCompleted: { type: Boolean, default: false },
    completedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

// Virtual: percentage complete
GoalSchema.virtual('percentage').get(function () {
  if (!this.target) return 0;
  return Math.min(100, Math.round((this.current / this.target) * 100));
});

GoalSchema.set('toJSON', { virtuals: true });
GoalSchema.set('toObject', { virtuals: true });

GoalSchema.index({ user: 1, isCompleted: 1 });

module.exports = mongoose.model('Goal', GoalSchema);
