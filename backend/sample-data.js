const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Project = require('./models/Project');
const Blog = require('./models/Blog');

// Load environment variables
dotenv.config();

// Sample Projects Data
const sampleProjects = [
  {
    title: "E-commerce Platform",
    description: "A full-featured e-commerce platform with cart, payments, and admin dashboard built with MERN stack.",
    longDescription: "This comprehensive e-commerce solution includes user authentication, product catalog, shopping cart functionality, secure payment processing with Stripe, order management, and a complete admin dashboard for inventory management.",
    technologies: ["React", "Node.js", "MongoDB", "Express", "Stripe", "JWT", "Tailwind CSS"],
    category: "Full Stack",
    featuredImage: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    demoUrl: "https://ecommerce-demo.vercel.app",
    githubUrl: "https://github.com/amrithnath/ecommerce-platform",
    status: "Completed",
    featured: true,
    startDate: new Date("2023-01-15"),
    endDate: new Date("2023-04-30"),
    teamSize: 1,
    myRole: "Full Stack Developer",
    features: [
      "User authentication and authorization",
      "Product catalog with search and filtering",
      "Shopping cart and wishlist functionality",
      "Secure payment processing with Stripe",
      "Order tracking and history",
      "Admin dashboard for product management",
      "Responsive design for all devices"
    ],
    challenges: [
      "Implementing secure payment processing",
      "Optimizing database queries for large product catalogs",
      "Creating an intuitive admin interface"
    ],
    learnings: [
      "Advanced state management with Redux",
      "Payment gateway integration",
      "Database optimization techniques"
    ]
  },
  {
    title: "Task Management App",
    description: "A collaborative task management application with real-time updates and team features.",
    longDescription: "A productivity application that helps teams manage projects and tasks efficiently with real-time collaboration, file attachments, comments, and progress tracking.",
    technologies: ["React", "Socket.io", "Node.js", "MongoDB", "Express", "Material-UI"],
    category: "Web Application",
    featuredImage: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
    demoUrl: "https://taskmanager-demo.vercel.app",
    githubUrl: "https://github.com/amrithnath/task-manager",
    status: "Completed",
    featured: true,
    startDate: new Date("2022-08-01"),
    endDate: new Date("2022-11-15"),
    teamSize: 2,
    myRole: "Lead Developer",
    features: [
      "Real-time collaboration with Socket.io",
      "Drag-and-drop task management",
      "Team invitation and role management",
      "File attachments and comments",
      "Progress tracking and analytics",
      "Email notifications"
    ]
  },
  {
    title: "Weather Dashboard",
    description: "A beautiful weather dashboard with forecasts, maps, and location-based weather data.",
    longDescription: "An interactive weather application that provides current conditions, 7-day forecasts, weather maps, and location-based weather data with a clean, intuitive interface.",
    technologies: ["React", "TypeScript", "OpenWeather API", "Chart.js", "Styled Components"],
    category: "Frontend",
    featuredImage: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600&h=400&fit=crop",
    demoUrl: "https://weather-dashboard-demo.vercel.app",
    githubUrl: "https://github.com/amrithnath/weather-dashboard",
    status: "Completed",
    featured: true,
    startDate: new Date("2022-05-01"),
    endDate: new Date("2022-06-30"),
    teamSize: 1,
    myRole: "Frontend Developer"
  },
  {
    title: "Blog CMS API",
    description: "A RESTful API for content management with authentication, CRUD operations, and file uploads.",
    longDescription: "A robust backend API for content management systems with user authentication, role-based access control, CRUD operations for posts, categories, and tags, plus file upload capabilities.",
    technologies: ["Node.js", "Express", "MongoDB", "JWT", "Multer", "Cloudinary"],
    category: "Backend",
    featuredImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop",
    githubUrl: "https://github.com/amrithnath/blog-cms-api",
    status: "Completed",
    featured: false,
    startDate: new Date("2023-06-01"),
    endDate: new Date("2023-07-15"),
    teamSize: 1,
    myRole: "Backend Developer"
  },
  {
    title: "Social Media Dashboard",
    description: "Analytics dashboard for social media metrics with data visualization and reporting.",
    longDescription: "A comprehensive analytics platform that aggregates data from multiple social media platforms, providing insights through interactive charts, reports, and customizable dashboards.",
    technologies: ["React", "D3.js", "Node.js", "PostgreSQL", "Express", "Chart.js"],
    category: "Full Stack",
    featuredImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    demoUrl: "https://social-dashboard-demo.vercel.app",
    githubUrl: "https://github.com/amrithnath/social-dashboard",
    status: "In Development",
    featured: true,
    startDate: new Date("2023-09-01"),
    teamSize: 3,
    myRole: "Full Stack Developer"
  }
];

// Sample Blog Posts Data
const sampleBlogs = [
  {
    title: "Getting Started with React Hooks: A Complete Guide",
    slug: "getting-started-with-react-hooks",
    excerpt: "Learn how to use React Hooks to manage state and side effects in functional components. This comprehensive guide covers useState, useEffect, and custom hooks.",
    content: `React Hooks revolutionized the way we write React components by allowing us to use state and other React features in functional components. In this comprehensive guide, we'll explore the most commonly used hooks and learn how to create our own custom hooks.

## What are React Hooks?

Hooks are functions that let you "hook into" React state and lifecycle features from functional components. They were introduced in React 16.8 and have become the preferred way to write React components.

## useState Hook

The useState hook allows you to add state to functional components:

\`\`\`javascript
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
\`\`\`

## useEffect Hook

The useEffect hook lets you perform side effects in functional components:

\`\`\`javascript
import React, { useState, useEffect } from 'react';

function Example() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = \`You clicked \${count} times\`;
  });

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
\`\`\`

## Custom Hooks

You can create your own hooks to reuse stateful logic:

\`\`\`javascript
import { useState, useEffect } from 'react';

function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(initialValue);

  return { count, increment, decrement, reset };
}
\`\`\`

## Best Practices

1. **Only call hooks at the top level** - Don't call hooks inside loops, conditions, or nested functions
2. **Use the ESLint plugin** - Install eslint-plugin-react-hooks to catch common mistakes
3. **Separate concerns** - Use multiple useEffect hooks for different concerns
4. **Optimize performance** - Use useMemo and useCallback when necessary

React Hooks provide a more direct API to the React concepts you already know. They're a powerful tool that can help you write cleaner, more maintainable code.`,
    author: "Amrithnath",
    featuredImage: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop",
    tags: ["React", "JavaScript", "Hooks", "Tutorial"],
    category: "React",
    readTime: 8,
    views: 1250,
    published: true,
    publishedAt: new Date("2023-10-15"),
    metaTitle: "React Hooks Complete Guide - useState, useEffect, Custom Hooks",
    metaDescription: "Learn React Hooks with this comprehensive guide covering useState, useEffect, and custom hooks with practical examples.",
    seoKeywords: ["react hooks", "usestate", "useeffect", "custom hooks", "react tutorial"]
  },
  {
    title: "Building Scalable APIs with Node.js and Express",
    slug: "building-scalable-apis-nodejs-express",
    excerpt: "Discover best practices for building robust and scalable REST APIs using Node.js and Express. Learn about middleware, error handling, authentication, and more.",
    content: `Building scalable APIs is crucial for modern web applications. In this guide, we'll explore best practices for creating robust APIs using Node.js and Express.

## Project Structure

Start with a well-organized project structure:

\`\`\`
api/
├── controllers/
├── models/
├── routes/
├── middleware/
├── utils/
├── config/
└── app.js
\`\`\`

## Setting Up Express

\`\`\`javascript
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const app = express();

// Security middleware
app.use(helmet());
app.use(cors());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
\`\`\`

## Error Handling Middleware

\`\`\`javascript
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  if (err.name === 'ValidationError') {
    return res.status(400).json({
      error: 'Validation Error',
      message: err.message
    });
  }

  if (err.name === 'UnauthorizedError') {
    return res.status(401).json({
      error: 'Unauthorized',
      message: 'Invalid token'
    });
  }

  res.status(500).json({
    error: 'Internal Server Error',
    message: 'Something went wrong!'
  });
};

app.use(errorHandler);
\`\`\`

## Authentication Middleware

\`\`\`javascript
const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  const token = req.header('x-auth-token');

  if (!token) {
    return res.status(401).json({ message: 'No token, authorization denied' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};
\`\`\`

## Input Validation

\`\`\`javascript
const { body, validationResult } = require('express-validator');

const userValidation = [
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
];

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};
\`\`\`

## Database Connection with Mongoose

\`\`\`javascript
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected');
  } catch (error) {
    console.error('Database connection failed:', error);
    process.exit(1);
  }
};
\`\`\`

## API Documentation

Use tools like Swagger to document your API:

\`\`\`javascript
const swaggerJsDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const swaggerOptions = {
  swaggerDefinition: {
    openapi: '3.0.0',
    info: {
      title: 'API Documentation',
      version: '1.0.0',
      description: 'A simple Express API'
    },
    servers: [
      {
        url: 'http://localhost:3000'
      }
    ]
  },
  apis: ['./routes/*.js']
};

const specs = swaggerJsDoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));
\`\`\`

## Testing

\`\`\`javascript
const request = require('supertest');
const app = require('../app');

describe('GET /api/users', () => {
  it('should return all users', async () => {
    const res = await request(app)
      .get('/api/users')
      .expect(200);

    expect(res.body).toHaveProperty('users');
    expect(Array.isArray(res.body.users)).toBe(true);
  });
});
\`\`\`

## Deployment Considerations

1. **Environment Variables** - Use environment variables for configuration
2. **Process Management** - Use PM2 for production process management
3. **Monitoring** - Implement logging and monitoring
4. **Caching** - Use Redis for caching frequently accessed data
5. **Load Balancing** - Use nginx for load balancing

Building scalable APIs requires careful planning and implementation of best practices. Focus on security, performance, and maintainability from the start.`,
    author: "Amrithnath",
    featuredImage: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&h=400&fit=crop",
    tags: ["Node.js", "Express", "API", "Backend", "JavaScript"],
    category: "Node.js",
    readTime: 12,
    views: 890,
    published: true,
    publishedAt: new Date("2023-09-22"),
    metaTitle: "Building Scalable APIs with Node.js and Express - Best Practices",
    metaDescription: "Learn how to build robust and scalable REST APIs using Node.js and Express with best practices for security, validation, and error handling.",
    seoKeywords: ["nodejs api", "express api", "rest api", "api best practices", "backend development"]
  },
  {
    title: "MongoDB Performance Optimization Techniques",
    slug: "mongodb-performance-optimization-techniques",
    excerpt: "Learn advanced MongoDB optimization techniques including indexing strategies, query optimization, and schema design patterns for better performance.",
    content: `MongoDB performance optimization is crucial for applications that handle large amounts of data. This guide covers essential techniques to improve your MongoDB performance.

## Indexing Strategies

Proper indexing is the most important factor for MongoDB performance:

### Single Field Indexes
\`\`\`javascript
// Create an index on the email field
db.users.createIndex({ email: 1 })

// Compound index for multiple fields
db.users.createIndex({ status: 1, createdAt: -1 })
\`\`\`

### Compound Indexes
\`\`\`javascript
// Order matters in compound indexes
db.products.createIndex({ category: 1, price: -1, rating: -1 })
\`\`\`

### Text Indexes for Search
\`\`\`javascript
db.articles.createIndex({ title: "text", content: "text" })
\`\`\`

## Query Optimization

### Use Projection
\`\`\`javascript
// Instead of returning all fields
db.users.find({ status: "active" })

// Use projection to return only needed fields
db.users.find({ status: "active" }, { name: 1, email: 1 })
\`\`\`

### Limit Results
\`\`\`javascript
// Always use limit for pagination
db.posts.find().limit(20).skip(20)
\`\`\`

### Use $match Early in Aggregation
\`\`\`javascript
db.orders.aggregate([
  { $match: { status: "completed" } }, // Filter early
  { $group: { _id: "$customerId", total: { $sum: "$amount" } } },
  { $sort: { total: -1 } }
])
\`\`\`

## Schema Design Patterns

### Embedding vs Referencing
\`\`\`javascript
// Embedding (good for one-to-few)
{
  _id: ObjectId("..."),
  name: "John Doe",
  addresses: [
    { type: "home", street: "123 Main St", city: "New York" },
    { type: "work", street: "456 Oak Ave", city: "Boston" }
  ]
}

// Referencing (good for one-to-many)
{
  _id: ObjectId("..."),
  name: "John Doe",
  orderIds: [ObjectId("..."), ObjectId("...")]
}
\`\`\`

### Bucket Pattern
\`\`\`javascript
// Instead of many small documents
{ timestamp: ISODate("2023-01-01T00:00:00Z"), temperature: 20.5 }
{ timestamp: ISODate("2023-01-01T00:01:00Z"), temperature: 20.7 }

// Use bucketing
{
  _id: ObjectId("..."),
  date: ISODate("2023-01-01"),
  readings: [
    { time: "00:00", temperature: 20.5 },
    { time: "00:01", temperature: 20.7 }
  ]
}
\`\`\`

## Connection Optimization

### Connection Pooling
\`\`\`javascript
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/myapp', {
  maxPoolSize: 10, // Maintain up to 10 socket connections
  serverSelectionTimeoutMS: 5000, // Keep trying to send operations for 5 seconds
  socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
  bufferCommands: false, // Disable mongoose buffering
  bufferMaxEntries: 0 // Disable mongoose buffering
});
\`\`\`

## Monitoring and Profiling

### Enable Profiling
\`\`\`javascript
// Profile slow operations (>100ms)
db.setProfilingLevel(1, { slowms: 100 })

// View profiling data
db.system.profile.find().limit(5).sort({ ts: -1 }).pretty()
\`\`\`

### Use explain()
\`\`\`javascript
// Analyze query execution
db.users.find({ email: "john@example.com" }).explain("executionStats")
\`\`\`

## Aggregation Pipeline Optimization

### Use $limit and $skip Efficiently
\`\`\`javascript
// Less efficient
db.posts.aggregate([
  { $sort: { createdAt: -1 } },
  { $skip: 1000 },
  { $limit: 10 }
])

// More efficient with index on createdAt
db.posts.aggregate([
  { $match: { createdAt: { $lt: lastSeenDate } } },
  { $sort: { createdAt: -1 } },
  { $limit: 10 }
])
\`\`\`

### Use $lookup Wisely
\`\`\`javascript
// Optimize $lookup with proper indexing
db.orders.aggregate([
  { $match: { status: "completed" } },
  {
    $lookup: {
      from: "customers",
      localField: "customerId",
      foreignField: "_id",
      as: "customer"
    }
  }
])
\`\`\`

## Hardware and Configuration

### MongoDB Configuration
\`\`\`yaml
# mongod.conf
storage:
  wiredTiger:
    engineConfig:
      cacheSizeGB: 8
    collectionConfig:
      blockCompressor: snappy

operationProfiling:
  slowOpThresholdMs: 100
  mode: slowOp
\`\`\`

### Hardware Recommendations
- **SSDs** for better I/O performance
- **Sufficient RAM** to fit working set in memory
- **Fast CPU** for complex aggregations
- **Network** optimization for replica sets

By implementing these optimization techniques, you can significantly improve your MongoDB performance and handle larger datasets more efficiently.`,
    author: "Amrithnath",
    featuredImage: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&h=400&fit=crop",
    tags: ["MongoDB", "Database", "Performance", "Optimization", "NoSQL"],
    category: "MongoDB",
    readTime: 15,
    views: 675,
    published: true,
    publishedAt: new Date("2023-08-10"),
    metaTitle: "MongoDB Performance Optimization - Advanced Techniques and Best Practices",
    metaDescription: "Comprehensive guide to MongoDB performance optimization covering indexing, query optimization, schema design, and monitoring techniques.",
    seoKeywords: ["mongodb optimization", "database performance", "mongodb indexing", "query optimization", "mongodb best practices"]
  }
];

// Function to populate database
const populateDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio');
    console.log('Connected to MongoDB');

    // Clear existing data
    await Project.deleteMany({});
    await Blog.deleteMany({});
    console.log('Cleared existing data');

    // Insert sample projects
    const projects = await Project.insertMany(sampleProjects);
    console.log(`Inserted ${projects.length} projects`);

    // Insert sample blogs
    const blogs = await Blog.insertMany(sampleBlogs);
    console.log(`Inserted ${blogs.length} blog posts`);

    console.log('Sample data populated successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error populating database:', error);
    process.exit(1);
  }
};

// Run the script
if (require.main === module) {
  populateDatabase();
}

module.exports = { sampleProjects, sampleBlogs }; 