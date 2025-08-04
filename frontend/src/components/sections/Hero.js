import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiExternalLink, FiCode, FiDatabase, FiServer } from 'react-icons/fi';
import { SiReact, SiNodedotjs, SiMongodb, SiExpress, SiJavascript, SiTailwindcss, SiGit, SiDocker } from 'react-icons/si';
import { useCursor } from '../../context/CursorContext';

const Hero = () => {
  const [currentText, setCurrentText] = useState(0);
  const { mouseEnterHandler, mouseLeaveHandler } = useCursor();

  const roles = [
    "MERN Stack Developer",
    "Full Stack Engineer", 
    "React Specialist",
    "Backend Developer"
  ];

  const techStack = [
    { icon: SiReact, name: 'React', color: '#61DAFB' },
    { icon: SiNodedotjs, name: 'Node.js', color: '#339933' },
    { icon: SiMongodb, name: 'MongoDB', color: '#47A248' },
    { icon: SiExpress, name: 'Express', color: '#000000' },
    { icon: SiJavascript, name: 'JavaScript', color: '#F7DF1E' },
    { icon: SiTailwindcss, name: 'Tailwind', color: '#06B6D4' },
    { icon: SiGit, name: 'Git', color: '#F05032' },
    { icon: SiDocker, name: 'Docker', color: '#2496ED' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % roles.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [roles.length]);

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

  const scrollToProjects = () => {
    const element = document.querySelector('#projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const downloadResume = () => {
    // This would typically download from your backend or a CDN
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Amrithnath_Resume.pdf';
    link.click();
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background Particles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="particles">
          {[...Array(50)].map((_, i) => (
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
          {/* Greeting */}
          <motion.div
            variants={itemVariants}
            className="mb-6"
          >
            <span className="text-lg md:text-xl text-primary-500 font-medium">Hello, I'm</span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4"
            onMouseEnter={() => mouseEnterHandler("Hi, I'm Amrithnath 👨‍💻 — MERN Developer. Let's explore!")}
            onMouseLeave={mouseLeaveHandler}
          >
            <span className="gradient-text">Amrithnath</span>
          </motion.h1>

          {/* Role with Typewriter Effect */}
          <motion.div
            variants={itemVariants}
            className="mb-8 h-16 md:h-20 flex items-center justify-center"
          >
            <motion.h2
              key={currentText}
              className="text-2xl md:text-4xl lg:text-5xl font-semibold text-gray-700 dark:text-gray-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              {roles[currentText]}
            </motion.h2>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            Passionate about creating amazing web experiences with modern technologies. 
            I build scalable applications using the MERN stack and love turning ideas into reality.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <motion.button
              onClick={scrollToProjects}
              className="px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onMouseEnter={() => mouseEnterHandler("Click to explore my creations 🔍")}
              onMouseLeave={mouseLeaveHandler}
            >
              <FiExternalLink />
              View Projects
            </motion.button>

            <motion.button
              onClick={downloadResume}
              className="px-8 py-4 border-2 border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onMouseEnter={() => mouseEnterHandler("Download my resume to know more 📄")}
              onMouseLeave={mouseLeaveHandler}
            >
              <FiDownload />
              Download Resume
            </motion.button>
          </motion.div>

          {/* Tech Stack */}
          <motion.div
            variants={itemVariants}
            className="mb-8"
          >
            <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-6">
              Technologies I Work With
            </h3>
            <div className="flex flex-wrap justify-center gap-6">
              {techStack.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  className="flex flex-col items-center p-4 rounded-lg bg-white/50 dark:bg-dark-200/50 backdrop-blur-sm border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300"
                  whileHover={{ 
                    scale: 1.1, 
                    rotate: 5,
                    backgroundColor: tech.color + '20'
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  onMouseEnter={() => mouseEnterHandler(`${tech.name} - One of my favorite tools!`)}
                  onMouseLeave={mouseLeaveHandler}
                >
                  <tech.icon 
                    size={32} 
                    style={{ color: tech.color }}
                    className="mb-2"
                  />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {tech.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-6 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full flex justify-center">
              <motion.div
                className="w-1 h-3 bg-gray-400 dark:bg-gray-600 rounded-full mt-2"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero; 