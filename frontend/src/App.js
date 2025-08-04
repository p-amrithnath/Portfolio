import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Context Providers
import { ThemeProvider } from './context/ThemeContext';
import { CursorProvider } from './context/CursorContext';

// Components
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Layout/Navbar';
import Home from './pages/Home';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import NotFound from './pages/NotFound';

function App() {
  return (
    <ThemeProvider>
      <CursorProvider>
        <Router>
          <div className="min-h-screen bg-white dark:bg-dark-100 text-gray-900 dark:text-white transition-colors duration-300 custom-cursor">
            <CustomCursor />
            <Navbar />
            
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            
            <ToastContainer
              position="bottom-right"
              autoClose={5000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="colored"
            />
          </div>
        </Router>
      </CursorProvider>
    </ThemeProvider>
  );
}

export default App; 