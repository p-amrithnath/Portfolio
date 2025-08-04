import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiStar, FiQuote } from 'react-icons/fi';
import { useCursor } from '../../context/CursorContext';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const { mouseEnterHandler, mouseLeaveHandler } = useCursor();

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Product Manager",
      company: "TechCorp Solutions",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b1b7?w=100&h=100&fit=crop&crop=face",
      content: "Amrithnath exceeded our expectations with his technical expertise and attention to detail. He delivered a complex web application on time and within budget. His communication skills and problem-solving abilities make him an invaluable team member.",
      rating: 5,
      project: "E-commerce Platform"
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "CTO",
      company: "StartupXYZ",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      content: "Working with Amrithnath was a game-changer for our startup. He not only built our platform from scratch but also provided valuable insights on architecture and scalability. His MERN stack expertise is top-notch.",
      rating: 5,
      project: "SaaS Platform"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "Design Director",
      company: "Creative Agency",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      content: "Amrithnath brought our designs to life perfectly! His ability to translate complex UI/UX designs into functional, responsive websites is impressive. He's detail-oriented and always suggests improvements.",
      rating: 5,
      project: "Corporate Website"
    },
    {
      id: 4,
      name: "David Thompson",
      role: "Engineering Manager",
      company: "Digital Solutions Inc",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
      content: "I've worked with many developers, but Amrithnath stands out for his clean code practices and innovative solutions. He's reliable, professional, and always willing to go the extra mile to ensure project success.",
      rating: 5,
      project: "API Development"
    },
    {
      id: 5,
      name: "Lisa Wang",
      role: "Founder",
      company: "EcoTech Startup",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face",
      content: "Amrithnath helped us launch our MVP in record time. His full-stack skills and understanding of modern development practices made the entire process smooth. Highly recommend for any web development needs!",
      rating: 5,
      project: "MVP Development"
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const goToNext = () => {
    setCurrentIndex(currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1);
  };

  const goToPrevious = () => {
    setCurrentIndex(currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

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

  const TestimonialCard = ({ testimonial, isActive }) => (
    <motion.div
      className={`bg-white dark:bg-dark-200 rounded-2xl p-8 shadow-lg ${
        isActive ? 'scale-100 opacity-100' : 'scale-95 opacity-50'
      } transition-all duration-500`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: isActive ? 1 : 0.5, scale: isActive ? 1 : 0.95 }}
      transition={{ duration: 0.5 }}
    >
      {/* Quote Icon */}
      <div className="text-primary-500 mb-4">
        <FiQuote className="w-8 h-8" />
      </div>

      {/* Rating */}
      <div className="flex items-center mb-4">
        {[...Array(5)].map((_, i) => (
          <FiStar
            key={i}
            className={`w-5 h-5 ${
              i < testimonial.rating
                ? 'text-yellow-400 fill-current'
                : 'text-gray-300 dark:text-gray-600'
            }`}
          />
        ))}
      </div>

      {/* Content */}
      <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-6 italic">
        "{testimonial.content}"
      </p>

      {/* Project */}
      <div className="mb-6">
        <span className="inline-block px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">
          Project: {testimonial.project}
        </span>
      </div>

      {/* Author */}
      <div className="flex items-center">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className="w-16 h-16 rounded-full object-cover mr-4"
        />
        <div>
          <h4 className="text-lg font-bold text-gray-900 dark:text-white">
            {testimonial.name}
          </h4>
          <p className="text-primary-500 font-medium">{testimonial.role}</p>
          <p className="text-gray-500 dark:text-gray-400 text-sm">{testimonial.company}</p>
        </div>
      </div>
    </motion.div>
  );

  return (
    <section id="testimonials" className="section-padding bg-gray-50 dark:bg-dark-200">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              What <span className="gradient-text">Clients Say</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Hear from those I've worked with - their words speak to the quality and 
              dedication I bring to every project
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div 
            variants={itemVariants} 
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
          >
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-500 mb-2">50+</div>
              <div className="text-gray-600 dark:text-gray-400">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-500 mb-2">100+</div>
              <div className="text-gray-600 dark:text-gray-400">Projects Delivered</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-500 mb-2">98%</div>
              <div className="text-gray-600 dark:text-gray-400">Satisfaction Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-500 mb-2">24h</div>
              <div className="text-gray-600 dark:text-gray-400">Avg Response Time</div>
            </div>
          </motion.div>

          {/* Testimonials Carousel */}
          <motion.div 
            variants={itemVariants}
            className="relative max-w-4xl mx-auto"
            onMouseEnter={() => {
              setIsAutoPlaying(false);
              mouseEnterHandler("Hear from those I've worked with 💬");
            }}
            onMouseLeave={() => {
              setIsAutoPlaying(true);
              mouseLeaveHandler();
            }}
          >
            {/* Navigation Buttons */}
            <button
              onClick={goToPrevious}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-12 z-10 p-3 bg-white dark:bg-dark-300 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
              onMouseEnter={() => mouseEnterHandler("Previous testimonial")}
              onMouseLeave={mouseLeaveHandler}
            >
              <FiChevronLeft className="w-6 h-6 text-gray-700 dark:text-gray-300" />
            </button>

            <button
              onClick={goToNext}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-12 z-10 p-3 bg-white dark:bg-dark-300 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
              onMouseEnter={() => mouseEnterHandler("Next testimonial")}
              onMouseLeave={mouseLeaveHandler}
            >
              <FiChevronRight className="w-6 h-6 text-gray-700 dark:text-gray-300" />
            </button>

            {/* Testimonials */}
            <div className="relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5 }}
                >
                  <TestimonialCard 
                    testimonial={testimonials[currentIndex]} 
                    isActive={true}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center space-x-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'bg-primary-500 w-8'
                      : 'bg-gray-300 dark:bg-gray-600 hover:bg-primary-300 dark:hover:bg-primary-700'
                  }`}
                  onMouseEnter={() => mouseEnterHandler(`Go to testimonial ${index + 1}`)}
                  onMouseLeave={mouseLeaveHandler}
                />
              ))}
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div variants={itemVariants} className="text-center mt-16">
            <div className="bg-primary-50 dark:bg-primary-900 rounded-2xl p-8 border border-primary-200 dark:border-primary-800">
              <h3 className="text-2xl font-bold text-primary-900 dark:text-primary-100 mb-4">
                Ready to Start Your Project?
              </h3>
              <p className="text-primary-700 dark:text-primary-300 mb-6">
                Join these satisfied clients and let's create something amazing together!
              </p>
              <button
                className="px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                onClick={() => {
                  const element = document.querySelector('#contact');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                onMouseEnter={() => mouseEnterHandler("Let's build something together 🤝")}
                onMouseLeave={mouseLeaveHandler}
              >
                Start a Project
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials; 