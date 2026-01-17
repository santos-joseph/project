import mongoose from 'mongoose';

const goalSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    targetAmount: {
      type: Number,
      required: true,
      min: 0,
    },
    currentAmount: {
      type: Number,
      default: 0,
      min: 0,
    },
    deadline: {
      type: Date,
      required: true,
    },
    color: {
      type: String,
      default: '#10B981',
      match: /^#[0-9A-F]{6}$/i,
    },
    status: {
      type: String,
      enum: ['active', 'completed', 'paused'],
      default: 'active',
    },
  },
  {
    timestamps: true,
  }
);

goalSchema.index({ userId: 1, status: 1 });

goalSchema.pre('save', function (next) {
  if (this.currentAmount >= this.targetAmount && this.status !== 'completed') {
    this.status = 'completed';
  }
  next();
});

const Goal = mongoose.model('Goal', goalSchema);
export default Goal;
