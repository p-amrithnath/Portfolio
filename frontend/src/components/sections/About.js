import React from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiHeart, FiTarget, FiTrendingUp } from 'react-icons/fi';
import { useCursor } from '../../context/CursorContext';

const About = () => {
  const { mouseEnterHandler, mouseLeaveHandler } = useCursor();

  const values = [
    {
      icon: FiCode,
      title: "Clean Code",
      description: "Writing maintainable, scalable, and efficient code that stands the test of time."
    },
    {
      icon: FiHeart,
      title: "User-Centric",
      description: "Putting user experience at the forefront of every design and development decision."
    },
    {
      icon: FiTarget,
      title: "Goal-Oriented",
      description: "Focused on delivering results that align with business objectives and user needs."
    },
    {
      icon: FiTrendingUp,
      title: "Continuous Learning",
      description: "Staying current with the latest technologies and best practices in web development."
    }
  ];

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

  return (
    <section id="about" className="section-padding bg-gray-50 dark:bg-dark-200">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <motion.div variants={itemVariants}>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                About <span className="gradient-text">Me</span>
              </h2>
              
              <div className="space-y-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                <p>
                  Hi! I'm Amrithnath, a passionate <strong className="text-primary-500">Full Stack Developer</strong> 
                  with over 5 years of experience creating digital experiences that make a difference. 
                  My journey in web development started with curiosity and has evolved into a career 
                  driven by innovation and excellence.
                </p>
                
                <p>
                  I specialize in the <strong className="text-primary-500">MERN stack</strong> (MongoDB, Express.js, React, Node.js) 
                  and have a deep understanding of modern web technologies. From responsive frontends 
                  to scalable backends, I enjoy the challenge of bringing ideas to life through code.
                </p>
                
                <p>
                  When I'm not coding, you'll find me exploring new technologies, contributing to 
                  open-source projects, or sharing knowledge with the developer community. I believe 
                  in continuous learning and staying ahead of the curve in this ever-evolving field.
                </p>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="text-center p-4 bg-white dark:bg-dark-100 rounded-lg shadow-md">
                  <div className="text-3xl font-bold text-primary-500 mb-2">5+</div>
                  <div className="text-gray-600 dark:text-gray-400">Years Experience</div>
                </div>
                <div className="text-center p-4 bg-white dark:bg-dark-100 rounded-lg shadow-md">
                  <div className="text-3xl font-bold text-primary-500 mb-2">100+</div>
                  <div className="text-gray-600 dark:text-gray-400">Projects Completed</div>
                </div>
              </div>
            </motion.div>

            {/* Image */}
            <motion.div 
              variants={itemVariants}
              className="relative"
              onMouseEnter={() => mouseEnterHandler("That's me! 👨‍💻")}
              onMouseLeave={mouseLeaveHandler}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-purple-500 rounded-2xl transform rotate-6"></div>
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=600&fit=crop&crop=face"
                  alt="Amrithnath"
                  className="relative rounded-2xl shadow-2xl w-full h-96 object-cover"
                />
              </div>
            </motion.div>
          </div>

          {/* Values Section */}
          <motion.div variants={itemVariants} className="mt-20">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                My <span className="gradient-text">Values</span>
              </h3>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                These principles guide every project I work on and every line of code I write
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  className="text-center p-6 bg-white dark:bg-dark-100 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                  whileHover={{ y: -10 }}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  onMouseEnter={() => mouseEnterHandler(value.description)}
                  onMouseLeave={mouseLeaveHandler}
                >
                  <div className="inline-flex p-3 bg-primary-100 dark:bg-primary-900 rounded-full mb-4">
                    <value.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {value.title}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About; 