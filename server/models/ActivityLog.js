const mongoose = require('mongoose');

const ActivityLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    date: {
      type: Date,
      required: true,
      default: () => new Date().setHours(0, 0, 0, 0), // start of day
    },
    steps: { type: Number, default: 0 },
    caloriesBurned: { type: Number, default: 0 },
    activeMinutes: { type: Number, default: 0 },
    distance: { type: Number, default: 0 },  // km
    // Heart rate
    heartRate: {
      avg:     { type: Number, default: null },
      resting: { type: Number, default: null },
      max:     { type: Number, default: null },
    },
    // Sleep
    sleep: {
      duration:  { type: Number, default: null }, // hours
      quality:   { type: String, enum: ['poor', 'fair', 'good', 'excellent'], default: null },
      deepSleep:  { type: Number, default: null }, // hours
      remSleep:   { type: Number, default: null }, // hours
    },
    // Move / Exercise / Stand rings (0–100%)
    rings: {
      move:     { type: Number, min: 0, max: 100, default: 0 },
      exercise: { type: Number, min: 0, max: 100, default: 0 },
      stand:    { type: Number, min: 0, max: 100, default: 0 },
    },
  },
  { timestamps: true }
);

// One log per user per day
ActivityLogSchema.index({ user: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('ActivityLog', ActivityLogSchema);
