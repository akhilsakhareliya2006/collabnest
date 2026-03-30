import mongoose from 'mongoose';

const badgeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a badge name'],
    unique: true,
    trim: true,
    maxlength: 50
  },
  description: {
    type: String,
    required: [true, 'Please provide a badge description'],
    maxlength: 500
  },
  icon: {
    type: String,
    required: [true, 'Please provide a badge icon URL or emoji']
  }
}, {
  timestamps: true
});

const Badge = mongoose.model('Badge', badgeSchema);

export default Badge;
