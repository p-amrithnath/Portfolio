# 🎨 Amrithnath's Portfolio Website

A modern, full-stack portfolio website built with React.js frontend and Node.js backend, featuring custom animations, dark mode, and interactive elements.

## 🚀 Features

- **Modern React Frontend** with React Router, Tailwind CSS, and Framer Motion
- **Custom Cursor Effects** with interactive prompts
- **Responsive Design** - Mobile-first approach
- **Dark/Light Mode** toggle with persistence
- **Interactive Sections**: Hero, About, Projects, Resume, Contact, Blog, Skills, Testimonials
- **Node.js Backend** with Express and MongoDB
- **Contact Form** with email integration
- **Blog Management** system with markdown support
- **PDF Resume** preview and download
- **Admin Dashboard** for content management

## 🛠️ Tech Stack

### Frontend
- React.js 18
- React Router v6
- Tailwind CSS
- Framer Motion
- React Icons
- React Hook Form
- Axios

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- Nodemailer
- Multer (file uploads)
- JWT Authentication
- CORS

## 📁 Project Structure

```
portfolio/
├── frontend/          # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── context/
│   │   └── utils/
│   └── public/
├── backend/           # Node.js backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── utils/
└── README.md
```

## 🚀 Local Setup Guide

### 📋 Prerequisites
- Node.js (v16+ recommended)
- MongoDB (local installation or MongoDB Atlas account)
- Git (optional)

### 🛠️ Quick Setup (5 minutes)

#### 1. Install All Dependencies
```bash
# Install root dependencies and both frontend/backend
npm run install-all
```

#### 2. Set Up Environment Variables
```bash
# Navigate to backend folder
cd backend

# Copy the environment template
cp .env.example .env
```

**Edit `backend/.env` with your settings:**
```env
PORT=5000
NODE_ENV=development

# Database - Use MongoDB Atlas (recommended) or local MongoDB
MONGODB_URI=mongodb://localhost:27017/portfolio
# OR for Atlas: mongodb+srv://username:password@cluster.mongodb.net/portfolio

# Security
JWT_SECRET=your_super_secure_jwt_secret_key_here

# Email Configuration (optional for testing)
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

# Admin Credentials
ADMIN_EMAIL=admin@amrithnath.dev
ADMIN_PASSWORD=secure_admin_password_123

# CORS
FRONTEND_URL=http://localhost:3000
```

#### 3. Set Up Database

**Option A - Local MongoDB:**
```bash
# Start MongoDB service (varies by OS)
# Windows: net start MongoDB
# macOS: brew services start mongodb-community
# Linux: sudo systemctl start mongod
```

**Option B - MongoDB Atlas (Recommended):**
1. Create free account at [MongoDB Atlas](https://cloud.mongodb.com)
2. Create a cluster and get connection string
3. Replace `MONGODB_URI` in `.env` with your Atlas connection string

#### 4. Populate Sample Data (Optional)
```bash
# Still in backend folder
node sample-data.js
```
This will populate your database with:
- 5 sample projects
- 3 sample blog posts
- Demo content for testing

#### 5. Start Development Servers
```bash
# Go back to root folder
cd ..

# Start both frontend and backend concurrently
npm run dev
```

### 🌐 Access Your Portfolio

Once running, open your browser to:

- **🎨 Frontend**: [http://localhost:3000](http://localhost:3000)
- **🔧 Backend API**: [http://localhost:5000](http://localhost:5000)
- **📊 API Health Check**: [http://localhost:5000/api/health](http://localhost:5000/api/health)

## 🎯 Available Scripts

```bash
# Install all dependencies for root, frontend, and backend
npm run install-all

# Start both frontend and backend in development mode
npm run dev

# Start only the backend server
npm run server

# Start only the frontend
npm run client

# Build frontend for production
npm run build

# Populate database with sample data
cd backend && node sample-data.js
```

## 🎨 Custom Cursor Prompts

Each section has unique cursor prompts for enhanced user experience:
- **Navigation**: "Navigate through my world of code!"
- **Hero**: "Hi, I'm Amrithnath 👨‍💻 — MERN Developer. Let's explore!"
- **Projects**: "Click to explore my creations 🔍"
- **Resume**: "Download my resume to know more 📄"
- **Contact**: "Let's build something together 🤝"
- **Blog**: "Read my thoughts on tech and development 🧠"
- **Skills**: "Here's what I bring to the table 🛠️"
- **Testimonials**: "Hear from those I've worked with 💬"

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly interactions
- Optimized images and performance

## 🌗 Dark Mode

- Toggle between light and dark themes
- Smooth transitions with CSS custom properties
- Persistent user preference with localStorage
- System preference detection

## 📧 Contact & Blog Features

- **Working contact form** with backend validation
- **Email notifications** sent to admin
- **Auto-reply emails** to users
- **Blog system** with markdown-like formatting
- **Admin authentication** for content management
- **Blog post likes** and view tracking
- **Search and filter** functionality

## 🐛 Troubleshooting

### Common Issues and Solutions

**1. MongoDB Connection Error:**
```bash
# Check if MongoDB is running locally
mongosh

# Or verify Atlas connection string format:
# mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>
```

**2. Port Already in Use:**
```bash
# Kill processes on ports 3000 or 5000
npx kill-port 3000 5000

# Or find and kill specific processes
lsof -ti:3000 | xargs kill -9
lsof -ti:5000 | xargs kill -9
```

**3. Dependencies Issues:**
```bash
# Clear cache and reinstall everything
rm -rf node_modules frontend/node_modules backend/node_modules
npm cache clean --force
npm run install-all
```

**4. Email Not Working:**
- Ensure `EMAIL_USER` and `EMAIL_PASS` are set in `.env`
- For Gmail, use an [App Password](https://support.google.com/accounts/answer/185833)
- Check your email provider's SMTP settings

**5. Sample Data Not Loading:**
```bash
# Make sure MongoDB is running first, then:
cd backend
node sample-data.js
```

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy the build folder
```

### Backend (Heroku/Railway)
```bash
cd backend
# Set environment variables in your hosting platform
npm start
```

### Environment Variables for Production
Make sure to set these in your hosting platform:
- `MONGODB_URI` (MongoDB Atlas connection string)
- `JWT_SECRET` (generate a secure random string)
- `EMAIL_USER` and `EMAIL_PASS` (for contact form)
- `ADMIN_EMAIL` and `ADMIN_PASSWORD` (admin access)
- `NODE_ENV=production`

## 🧪 Testing Features

After setup, test these features:

✅ **Navigation**
- Smooth scroll between sections
- Mobile hamburger menu
- Dark/light mode toggle

✅ **Interactive Elements**
- Custom cursor prompts
- Project modal popups
- Skills progress animations
- Testimonial carousel

✅ **Forms**
- Contact form submission
- Email notifications (if configured)
- Form validation

✅ **Blog System**
- Browse blog posts
- Read individual articles
- Like posts (backend integration)

✅ **Resume**
- PDF preview toggle
- Download functionality
- Timeline animations

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **React Team** for the amazing framework
- **Tailwind CSS** for the utility-first CSS framework
- **Framer Motion** for smooth animations
- **MongoDB** for the flexible database
- **Vercel/Netlify** for easy deployment options

---

**Made with ❤️ by Amrithnath**

*Feel free to use this code for your own portfolio! If you find it helpful, please give it a ⭐* 