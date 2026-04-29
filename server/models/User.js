const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a name'],
      trim: true,
      maxlength: [60, 'Name cannot exceed 60 characters'],
    },
    email: {
      type: String,
      required: [true, 'Please add an email'],
      unique: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    },
    password: {
      type: String,
      required: [true, 'Please add a password'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false,
    },
    avatar: {
      type: String,
      default: '',
    },
    // Physical stats
    weight: { type: Number, default: 70 },       // kg
    height: { type: Number, default: 170 },      // cm
    dateOfBirth: { type: Date },
    gender: { type: String, enum: ['male', 'female', 'other', 'prefer_not_to_say'], default: 'prefer_not_to_say' },
    fitnessLevel: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced', 'elite'],
      default: 'intermediate',
    },
    // Preferences
    preferences: {
      darkMode:          { type: Boolean, default: true },
      notifications:     { type: Boolean, default: true },
      smartSuggestions:  { type: Boolean, default: true },
      weeklyReports:     { type: Boolean, default: false },
      units:             { type: String, enum: ['metric', 'imperial'], default: 'metric' },
    },
    // Active workout plan
    activePlan: { type: String, default: null },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
  },
  { timestamps: true }
);

// Hash password before saving
UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Sign JWT and return
UserSchema.methods.getSignedJwtToken = function () {
  return jwt.sign({ id: this._id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};

// Match entered password to hashed password
UserSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Virtual: BMI
UserSchema.virtual('bmi').get(function () {
  if (!this.weight || !this.height) return null;
  const heightM = this.height / 100;
  return (this.weight / (heightM * heightM)).toFixed(1);
});

UserSchema.set('toJSON', { virtuals: true });
UserSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('User', UserSchema);
