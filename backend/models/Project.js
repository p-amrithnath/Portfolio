const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Project title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Project description is required'],
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  longDescription: {
    type: String,
    trim: true,
    maxlength: [2000, 'Long description cannot exceed 2000 characters']
  },
  technologies: [{
    type: String,
    required: true,
    trim: true
  }],
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['Web Application', 'Mobile App', 'API', 'Full Stack', 'Frontend', 'Backend', 'Other'],
    default: 'Web Application'
  },
  images: [{
    url: String,
    alt: String,
    caption: String
  }],
  featuredImage: {
    type: String,
    required: [true, 'Featured image is required']
  },
  demoUrl: {
    type: String,
    trim: true,
    match: [/^https?:\/\/.+/, 'Please provide a valid URL']
  },
  githubUrl: {
    type: String,
    trim: true,
    match: [/^https?:\/\/.+/, 'Please provide a valid URL']
  },
  status: {
    type: String,
    enum: ['In Development', 'Completed', 'Maintenance', 'Archived'],
    default: 'Completed'
  },
  featured: {
    type: Boolean,
    default: false
  },
  order: {
    type: Number,
    default: 0
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date
  },
  teamSize: {
    type: Number,
    default: 1
  },
  myRole: {
    type: String,
    trim: true,
    default: 'Full Stack Developer'
  },
  challenges: [{
    type: String,
    trim: true
  }],
  learnings: [{
    type: String,
    trim: true
  }],
  features: [{
    type: String,
    trim: true
  }],
  published: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Indexes for better performance
projectSchema.index({ featured: -1, order: 1 });
projectSchema.index({ category: 1 });
projectSchema.index({ technologies: 1 });
projectSchema.index({ published: 1, createdAt: -1 });

// Virtual for project duration
projectSchema.virtual('duration').get(function() {
  const start = this.startDate;
  const end = this.endDate || new Date();
  const diffTime = Math.abs(end - start);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  const months = Math.floor(diffDays / 30);
  const days = diffDays % 30;
  
  if (months > 0) {
    return `${months} month${months > 1 ? 's' : ''}${days > 0 ? ` ${days} day${days > 1 ? 's' : ''}` : ''}`;
  }
  return `${days} day${days > 1 ? 's' : ''}`;
});

module.exports = mongoose.model('Project', projectSchema); 