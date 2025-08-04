const express = require('express');
const { body, validationResult } = require('express-validator');
const Project = require('../models/Project');

const router = express.Router();

// @route   GET /api/projects
// @desc    Get all published projects
// @access  Public
router.get('/', async (req, res) => {
  try {
    const featured = req.query.featured === 'true';
    const category = req.query.category;
    const technology = req.query.technology;
    const limit = parseInt(req.query.limit) || 0;

    // Build query
    let query = { published: true };
    
    if (featured) {
      query.featured = true;
    }
    
    if (category) {
      query.category = category;
    }
    
    if (technology) {
      query.technologies = { $in: [technology] };
    }

    let projectsQuery = Project.find(query)
      .select('-__v')
      .sort({ featured: -1, order: 1, createdAt: -1 });

    if (limit > 0) {
      projectsQuery = projectsQuery.limit(limit);
    }

    const projects = await projectsQuery;

    res.json({
      success: true,
      data: projects
    });

  } catch (error) {
    console.error('Get projects error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch projects'
    });
  }
});

// @route   GET /api/projects/featured
// @desc    Get featured projects
// @access  Public
router.get('/featured', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 6;

    const projects = await Project.find({ 
      published: true, 
      featured: true 
    })
      .select('-__v')
      .sort({ order: 1, createdAt: -1 })
      .limit(limit);

    res.json({
      success: true,
      data: projects
    });

  } catch (error) {
    console.error('Get featured projects error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch featured projects'
    });
  }
});

// @route   GET /api/projects/categories
// @desc    Get all project categories with counts
// @access  Public
router.get('/categories', async (req, res) => {
  try {
    const categories = await Project.aggregate([
      { $match: { published: true } },
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    res.json({
      success: true,
      data: categories.map(cat => ({
        name: cat._id,
        count: cat.count
      }))
    });

  } catch (error) {
    console.error('Get project categories error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch project categories'
    });
  }
});

// @route   GET /api/projects/technologies
// @desc    Get all technologies used in projects
// @access  Public
router.get('/technologies', async (req, res) => {
  try {
    const technologies = await Project.aggregate([
      { $match: { published: true } },
      { $unwind: '$technologies' },
      { $group: { _id: '$technologies', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    res.json({
      success: true,
      data: technologies.map(tech => ({
        name: tech._id,
        count: tech.count
      }))
    });

  } catch (error) {
    console.error('Get technologies error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch technologies'
    });
  }
});

// @route   GET /api/projects/:id
// @desc    Get single project by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const project = await Project.findOne({
      _id: req.params.id,
      published: true
    }).select('-__v');

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    res.json({
      success: true,
      data: project
    });

  } catch (error) {
    console.error('Get project error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch project'
    });
  }
});

// @route   POST /api/projects
// @desc    Create new project (admin only)
// @access  Private
router.post('/', [
  body('title').trim().isLength({ min: 3, max: 100 }).withMessage('Title must be between 3 and 100 characters'),
  body('description').trim().isLength({ min: 10, max: 500 }).withMessage('Description must be between 10 and 500 characters'),
  body('technologies').isArray({ min: 1 }).withMessage('At least one technology is required'),
  body('category').isIn(['Web Application', 'Mobile App', 'API', 'Full Stack', 'Frontend', 'Backend', 'Other']).withMessage('Invalid category'),
  body('featuredImage').notEmpty().withMessage('Featured image is required'),
  body('startDate').isISO8601().withMessage('Valid start date is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const project = new Project(req.body);
    await project.save();

    res.status(201).json({
      success: true,
      message: 'Project created successfully',
      data: project
    });

  } catch (error) {
    console.error('Create project error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create project'
    });
  }
});

// @route   PUT /api/projects/:id
// @desc    Update project (admin only)
// @access  Private
router.put('/:id', async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    res.json({
      success: true,
      message: 'Project updated successfully',
      data: project
    });

  } catch (error) {
    console.error('Update project error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update project'
    });
  }
});

// @route   DELETE /api/projects/:id
// @desc    Delete project (admin only)
// @access  Private
router.delete('/:id', async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    res.json({
      success: true,
      message: 'Project deleted successfully'
    });

  } catch (error) {
    console.error('Delete project error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete project'
    });
  }
});

module.exports = router; 