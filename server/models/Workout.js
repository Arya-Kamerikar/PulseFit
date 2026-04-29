const mongoose = require('mongoose');

const WorkoutSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    type: {
      type: String,
      required: [true, 'Workout type is required'],
      enum: [
        'Running', 'Cycling', 'Strength Training', 'HIIT',
        'Yoga', 'Swimming', 'Walking', 'Pilates', 'Boxing',
        'CrossFit', 'Rowing', 'Jump Rope', 'Other',
      ],
    },
    duration: {
      type: Number, // minutes
      required: [true, 'Duration is required'],
      min: [1, 'Duration must be at least 1 minute'],
    },
    intensity: {
      type: String,
      enum: ['Low', 'Moderate', 'High', 'Max'],
      default: 'Moderate',
    },
    caloriesBurned: {
      type: Number,
      default: 0,
    },
    distance: {
      type: Number, // km
      default: null,
    },
    heartRateAvg: {
      type: Number,
      default: null,
    },
    heartRateMax: {
      type: Number,
      default: null,
    },
    notes: {
      type: String,
      maxlength: [500, 'Notes cannot exceed 500 characters'],
      default: '',
    },
    date: {
      type: Date,
      default: Date.now,
    },
    // Linked plan
    planName: { type: String, default: null },
  },
  { timestamps: true }
);

// Auto-calculate estimated calories if not provided
WorkoutSchema.pre('save', function (next) {
  if (!this.caloriesBurned || this.caloriesBurned === 0) {
    const MET_VALUES = {
      Running: 9.8, Cycling: 7.5, 'Strength Training': 5.0,
      HIIT: 10.0, Yoga: 3.0, Swimming: 7.0, Walking: 3.5,
      Pilates: 3.5, Boxing: 9.0, CrossFit: 10.0, Rowing: 8.0,
      'Jump Rope': 10.0, Other: 5.0,
    };
    const met = MET_VALUES[this.type] || 5.0;
    const weightKg = 70; // default; ideally from user profile
    this.caloriesBurned = Math.round((met * weightKg * (this.duration / 60)));
  }
  next();
});

// Indexes for fast queries
WorkoutSchema.index({ user: 1, date: -1 });
WorkoutSchema.index({ user: 1, type: 1 });

module.exports = mongoose.model('Workout', WorkoutSchema);
