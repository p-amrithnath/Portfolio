import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiExternalLink, FiCalendar, FiMapPin, FiBriefcase, FiGraduationCap } from 'react-icons/fi';
import { useCursor } from '../../context/CursorContext';

const Resume = () => {
  const [showPDF, setShowPDF] = useState(false);
  const { mouseEnterHandler, mouseLeaveHandler } = useCursor();

  const experience = [
    {
      title: "Senior Full Stack Developer",
      company: "TechCorp Solutions",
      location: "San Francisco, CA",
      period: "Jan 2022 - Present",
      type: "Full-time",
      description: "Led development of scalable web applications using MERN stack, mentored junior developers, and implemented CI/CD pipelines.",
      achievements: [
        "Increased application performance by 40% through optimization",
        "Led team of 5 developers on major client projects",
        "Implemented automated testing reducing bugs by 60%"
      ],
      technologies: ["React", "Node.js", "MongoDB", "AWS", "Docker"]
    },
    {
      title: "Full Stack Developer",
      company: "Digital Innovations Inc",
      location: "Remote",
      period: "Jun 2020 - Dec 2021",
      type: "Full-time",
      description: "Developed and maintained multiple client applications, collaborated with cross-functional teams, and delivered projects on time.",
      achievements: [
        "Built 15+ client applications from scratch",
        "Reduced development time by 30% with reusable components",
        "Improved client satisfaction scores by 25%"
      ],
      technologies: ["React", "Express", "PostgreSQL", "GraphQL"]
    },
    {
      title: "Frontend Developer",
      company: "StartupXYZ",
      location: "New York, NY",
      period: "Jan 2019 - May 2020",
      type: "Full-time",
      description: "Focused on creating responsive user interfaces and improving user experience across web and mobile platforms.",
      achievements: [
        "Redesigned company website increasing conversion by 35%",
        "Implemented responsive design for all platforms",
        "Collaborated with UX team on design system"
      ],
      technologies: ["React", "TypeScript", "Sass", "Jest"]
    }
  ];

  const education = [
    {
      degree: "Bachelor of Science in Computer Science",
      institution: "University of California, Berkeley",
      location: "Berkeley, CA",
      period: "2015 - 2019",
      gpa: "3.8/4.0",
      relevant: ["Data Structures", "Algorithms", "Web Development", "Database Systems"]
    },
    {
      degree: "Full Stack Web Development Bootcamp",
      institution: "General Assembly",
      location: "San Francisco, CA",
      period: "2018",
      description: "Intensive 12-week program covering modern web development technologies and best practices."
    }
  ];

  const certifications = [
    {
      name: "AWS Certified Developer",
      issuer: "Amazon Web Services",
      date: "2023",
      credential: "AWS-DEV-2023-001"
    },
    {
      name: "React Developer Certification",
      issuer: "Meta",
      date: "2022",
      credential: "META-REACT-2022"
    },
    {
      name: "MongoDB Developer Path",
      issuer: "MongoDB University",
      date: "2021",
      credential: "M001-M220"
    }
  ];

  const downloadResume = () => {
    // In a real application, this would download from your backend or CDN
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Amrithnath_Resume.pdf';
    link.click();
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

  const ExperienceCard = ({ exp, index }) => (
    <motion.div
      className="relative bg-white dark:bg-dark-200 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
      variants={itemVariants}
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2 }}
    >
      {/* Timeline Dot */}
      <div className="absolute -left-3 top-8 w-6 h-6 bg-primary-500 rounded-full border-4 border-white dark:border-dark-100"></div>
      
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">{exp.title}</h3>
          <p className="text-primary-500 font-medium">{exp.company}</p>
        </div>
        <div className="text-right text-sm text-gray-500 dark:text-gray-400">
          <div className="flex items-center mb-1">
            <FiCalendar className="w-4 h-4 mr-1" />
            {exp.period}
          </div>
          <div className="flex items-center">
            <FiMapPin className="w-4 h-4 mr-1" />
            {exp.location}
          </div>
        </div>
      </div>

      <p className="text-gray-600 dark:text-gray-400 mb-4">{exp.description}</p>

      <div className="mb-4">
        <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Key Achievements:</h4>
        <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-400">
          {exp.achievements.map((achievement, i) => (
            <li key={i}>{achievement}</li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap gap-2">
        {exp.technologies.map((tech, i) => (
          <span
            key={i}
            className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-sm"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  );

  return (
    <section id="resume" className="section-padding bg-white dark:bg-dark-100">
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
              My <span className="gradient-text">Resume</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-8">
              A detailed overview of my professional journey, skills, and achievements in software development
            </p>
            
            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                onClick={downloadResume}
                className="px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onMouseEnter={() => mouseEnterHandler("Download my resume to know more 📄")}
                onMouseLeave={mouseLeaveHandler}
              >
                <FiDownload />
                Download PDF
              </motion.button>
              
              <motion.button
                onClick={() => setShowPDF(!showPDF)}
                className="px-8 py-4 border-2 border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onMouseEnter={() => mouseEnterHandler("Preview resume in browser")}
                onMouseLeave={mouseLeaveHandler}
              >
                <FiExternalLink />
                {showPDF ? 'Hide Preview' : 'View Preview'}
              </motion.button>
            </div>
          </motion.div>

          {/* PDF Preview */}
          {showPDF && (
            <motion.div
              className="mb-16 bg-gray-100 dark:bg-dark-200 rounded-xl p-8"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="h-96 flex items-center justify-center bg-gray-50">
                  <div className="text-center">
                    <FiBriefcase className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">PDF Preview would appear here</p>
                    <p className="text-sm text-gray-500 mt-2">
                      In a real implementation, you'd embed a PDF viewer or use a service like PDF.js
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Professional Experience */}
          <motion.div variants={itemVariants} className="mb-16">
            <div className="flex items-center mb-8">
              <FiBriefcase className="w-8 h-8 text-primary-500 mr-3" />
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
                Professional Experience
              </h3>
            </div>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-0 top-0 bottom-0 w-px bg-primary-200 dark:bg-primary-800 ml-3"></div>
              
              <div className="space-y-8 ml-8">
                {experience.map((exp, index) => (
                  <ExperienceCard key={index} exp={exp} index={index} />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Education & Certifications */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Education */}
            <motion.div variants={itemVariants}>
              <div className="flex items-center mb-8">
                <FiGraduationCap className="w-8 h-8 text-primary-500 mr-3" />
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white">Education</h3>
              </div>

              <div className="space-y-6">
                {education.map((edu, index) => (
                  <motion.div
                    key={index}
                    className="bg-white dark:bg-dark-200 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                    whileHover={{ y: -5 }}
                  >
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      {edu.degree}
                    </h4>
                    <p className="text-primary-500 font-medium mb-2">{edu.institution}</p>
                    <div className="flex justify-between items-center mb-3 text-sm text-gray-500 dark:text-gray-400">
                      <span>{edu.period}</span>
                      <span>{edu.location}</span>
                    </div>
                    {edu.gpa && (
                      <p className="text-gray-600 dark:text-gray-400 mb-2">GPA: {edu.gpa}</p>
                    )}
                    {edu.description && (
                      <p className="text-gray-600 dark:text-gray-400 mb-2">{edu.description}</p>
                    )}
                    {edu.relevant && (
                      <div className="flex flex-wrap gap-2">
                        {edu.relevant.map((course, i) => (
                          <span
                            key={i}
                            className="px-2 py-1 bg-gray-100 dark:bg-dark-300 text-gray-700 dark:text-gray-300 rounded text-sm"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Certifications */}
            <motion.div variants={itemVariants}>
              <div className="flex items-center mb-8">
                <FiBriefcase className="w-8 h-8 text-primary-500 mr-3" />
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white">Certifications</h3>
              </div>

              <div className="space-y-6">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={index}
                    className="bg-white dark:bg-dark-200 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                    whileHover={{ y: -5 }}
                  >
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      {cert.name}
                    </h4>
                    <p className="text-primary-500 font-medium mb-2">{cert.issuer}</p>
                    <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400">
                      <span>Issued: {cert.date}</span>
                      <span>ID: {cert.credential}</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Skills Summary */}
              <motion.div
                className="mt-8 bg-primary-50 dark:bg-primary-900 rounded-xl p-6 border border-primary-200 dark:border-primary-800"
                whileHover={{ scale: 1.02 }}
              >
                <h4 className="text-lg font-bold text-primary-900 dark:text-primary-100 mb-4">
                  Quick Skills Overview
                </h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="font-medium text-primary-800 dark:text-primary-200 mb-2">Frontend</div>
                    <div className="text-primary-700 dark:text-primary-300">
                      React, TypeScript, Tailwind CSS
                    </div>
                  </div>
                  <div>
                    <div className="font-medium text-primary-800 dark:text-primary-200 mb-2">Backend</div>
                    <div className="text-primary-700 dark:text-primary-300">
                      Node.js, Express, MongoDB
                    </div>
                  </div>
                  <div>
                    <div className="font-medium text-primary-800 dark:text-primary-200 mb-2">DevOps</div>
                    <div className="text-primary-700 dark:text-primary-300">
                      AWS, Docker, CI/CD
                    </div>
                  </div>
                  <div>
                    <div className="font-medium text-primary-800 dark:text-primary-200 mb-2">Tools</div>
                    <div className="text-primary-700 dark:text-primary-300">
                      Git, VS Code, Figma
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Call to Action */}
          <motion.div variants={itemVariants} className="text-center mt-16">
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
              Interested in my background? Let's discuss how I can contribute to your team!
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
              Get In Touch
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Resume; 