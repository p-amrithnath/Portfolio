import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHome, FiArrowLeft, FiSearch } from 'react-icons/fi';
import { useCursor } from '../context/CursorContext';

const NotFound = () => {
  const { mouseEnterHandler, mouseLeaveHandler } = useCursor();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  const floatingVariants = {
    float: {
      y: [-10, 10, -10],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-dark-100 flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background Particles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="particles">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 6}s`,
                animationDuration: `${6 + Math.random() * 4}s`
              }}
              animate={{
                y: [0, -100, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                delay: Math.random() * 6,
              }}
            />
          ))}
        </div>
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          className="text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* 404 Number */}
          <motion.div
            className="mb-8"
            variants={floatingVariants}
            animate="float"
          >
            <motion.h1
              className="text-9xl md:text-[12rem] font-bold gradient-text mb-4"
              variants={itemVariants}
            >
              404
            </motion.h1>
          </motion.div>

          {/* Error Message */}
          <motion.div variants={itemVariants} className="mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Oops! Page Not Found
            </h2>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
              The page you're looking for seems to have wandered off into the digital void. 
              Don't worry, even the best developers get lost sometimes!
            </p>
          </motion.div>

          {/* Fun Message */}
          <motion.div
            variants={itemVariants}
            className="mb-12 p-6 bg-primary-50 dark:bg-primary-900 rounded-2xl border border-primary-200 dark:border-primary-800 max-w-lg mx-auto"
          >
            <div className="text-4xl mb-3">🚀</div>
            <p className="text-primary-700 dark:text-primary-300">
              While you're here, did you know that the first 404 error was discovered at CERN? 
              The room where the World Wide Web was invented was actually room 404!
            </p>
          </motion.div>

          {/* Action Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="inline-flex items-center px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              onMouseEnter={() => mouseEnterHandler("Take me home! 🏠")}
              onMouseLeave={mouseLeaveHandler}
            >
              <FiHome className="mr-2" />
              Go Home
            </Link>

            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center px-8 py-4 border-2 border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white rounded-lg font-semibold transition-all duration-300"
              onMouseEnter={() => mouseEnterHandler("Go back to previous page")}
              onMouseLeave={mouseLeaveHandler}
            >
              <FiArrowLeft className="mr-2" />
              Go Back
            </button>

            <Link
              to="/blog"
              className="inline-flex items-center px-8 py-4 bg-gray-100 dark:bg-dark-300 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-dark-400 rounded-lg font-semibold transition-all duration-300"
              onMouseEnter={() => mouseEnterHandler("Check out my blog posts")}
              onMouseLeave={mouseLeaveHandler}
            >
              <FiSearch className="mr-2" />
              Browse Blog
            </Link>
          </motion.div>

          {/* Additional Navigation */}
          <motion.div variants={itemVariants} className="mt-16">
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              Or explore other sections of my portfolio:
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                { name: 'Projects', href: '/#projects' },
                { name: 'Skills', href: '/#skills' },
                { name: 'Resume', href: '/#resume' },
                { name: 'Contact', href: '/#contact' }
              ].map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  className="px-4 py-2 text-primary-500 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900 rounded-lg transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  onMouseEnter={() => mouseEnterHandler(`Check out my ${link.name.toLowerCase()}`)}
                  onMouseLeave={mouseLeaveHandler}
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Fun Coding Joke */}
          <motion.div
            variants={itemVariants}
            className="mt-16 p-4 bg-gray-50 dark:bg-dark-200 rounded-lg max-w-md mx-auto"
          >
            <p className="text-sm text-gray-600 dark:text-gray-400 italic">
              "Why do programmers prefer dark mode? Because light attracts bugs!" 🐛
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound; 