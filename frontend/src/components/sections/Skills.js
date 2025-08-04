import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  SiReact, SiNodedotjs, SiMongodb, SiExpress, SiJavascript, SiTypescript,
  SiTailwindcss, SiBootstrap, SiSass, SiHtml5, SiCss3, 
  SiGit, SiDocker, SiAws, SiFirebase, SiNetlify, SiVercel,
  SiVisualstudiocode, SiFigma, SiPostman, SiSlack
} from 'react-icons/si';
import { FiDatabase, FiServer, FiCode, FiTool } from 'react-icons/fi';
import { useCursor } from '../../context/CursorContext';

const Skills = () => {
  const { mouseEnterHandler, mouseLeaveHandler } = useCursor();
  const [visibleSkills, setVisibleSkills] = useState({});

  const skillCategories = [
    {
      title: "Frontend Development",
      icon: FiCode,
      color: "from-blue-500 to-purple-600",
      skills: [
        { name: "React.js", level: 95, icon: SiReact, color: "#61DAFB" },
        { name: "JavaScript", level: 90, icon: SiJavascript, color: "#F7DF1E" },
        { name: "TypeScript", level: 85, icon: SiTypescript, color: "#3178C6" },
        { name: "HTML5", level: 95, icon: SiHtml5, color: "#E34F26" },
        { name: "CSS3", level: 90, icon: SiCss3, color: "#1572B6" },
        { name: "Tailwind CSS", level: 90, icon: SiTailwindcss, color: "#06B6D4" },
        { name: "Sass", level: 80, icon: SiSass, color: "#CC6699" },
        { name: "Bootstrap", level: 85, icon: SiBootstrap, color: "#7952B3" }
      ]
    },
    {
      title: "Backend Development",
      icon: FiServer,
      color: "from-green-500 to-teal-600",
      skills: [
        { name: "Node.js", level: 90, icon: SiNodedotjs, color: "#339933" },
        { name: "Express.js", level: 85, icon: SiExpress, color: "#000000" },
        { name: "MongoDB", level: 80, icon: SiMongodb, color: "#47A248" },
        { name: "RESTful APIs", level: 90, icon: FiServer, color: "#FF6B6B" },
        { name: "Authentication", level: 85, icon: FiDatabase, color: "#4ECDC4" },
        { name: "Database Design", level: 80, icon: FiDatabase, color: "#45B7D1" }
      ]
    },
    {
      title: "DevOps & Tools",
      icon: FiTool,
      color: "from-orange-500 to-red-600",
      skills: [
        { name: "Git", level: 90, icon: SiGit, color: "#F05032" },
        { name: "Docker", level: 75, icon: SiDocker, color: "#2496ED" },
        { name: "AWS", level: 70, icon: SiAws, color: "#FF9900" },
        { name: "Firebase", level: 80, icon: SiFirebase, color: "#FFCA28" },
        { name: "Netlify", level: 85, icon: SiNetlify, color: "#00C7B7" },
        { name: "Vercel", level: 85, icon: SiVercel, color: "#000000" },
        { name: "VS Code", level: 95, icon: SiVisualstudiocode, color: "#007ACC" },
        { name: "Postman", level: 85, icon: SiPostman, color: "#FF6C37" }
      ]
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

  const SkillBar = ({ skill, index, categoryIndex }) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, (categoryIndex * 500) + (index * 100));

      return () => clearTimeout(timer);
    }, [index, categoryIndex]);

    return (
      <motion.div
        className="skill-item"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 }}
        onMouseEnter={() => mouseEnterHandler(`${skill.name} - ${skill.level}% proficiency`)}
        onMouseLeave={mouseLeaveHandler}
      >
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center">
            <skill.icon 
              size={20} 
              style={{ color: skill.color }}
              className="mr-2"
            />
            <span className="text-gray-800 dark:text-gray-200 font-medium">
              {skill.name}
            </span>
          </div>
          <span className="text-sm text-gray-600 dark:text-gray-400 font-semibold">
            {skill.level}%
          </span>
        </div>
        
        <div className="w-full bg-gray-200 dark:bg-dark-300 rounded-full h-2 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-primary-400 to-primary-600 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: isVisible ? `${skill.level}%` : 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>
      </motion.div>
    );
  };

  const SkillCategory = ({ category, index }) => (
    <motion.div
      className="bg-white dark:bg-dark-200 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
      variants={itemVariants}
      whileHover={{ y: -5 }}
    >
      {/* Category Header */}
      <div className="text-center mb-8">
        <div className={`inline-flex p-4 rounded-full bg-gradient-to-r ${category.color} mb-4`}>
          <category.icon className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
          {category.title}
        </h3>
      </div>

      {/* Skills List */}
      <div className="space-y-6">
        {category.skills.map((skill, skillIndex) => (
          <SkillBar 
            key={skill.name} 
            skill={skill} 
            index={skillIndex}
            categoryIndex={index}
          />
        ))}
      </div>
    </motion.div>
  );

  return (
    <section id="skills" className="section-padding bg-white dark:bg-dark-100">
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
              My <span className="gradient-text">Skills</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Here's what I bring to the table - a comprehensive set of modern development skills
              built through hands-on experience and continuous learning
            </p>
          </motion.div>

          {/* Skills Overview */}
          <motion.div 
            variants={itemVariants} 
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
          >
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-500 mb-2">5+</div>
              <div className="text-gray-600 dark:text-gray-400">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-500 mb-2">50+</div>
              <div className="text-gray-600 dark:text-gray-400">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-500 mb-2">20+</div>
              <div className="text-gray-600 dark:text-gray-400">Technologies</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-500 mb-2">24/7</div>
              <div className="text-gray-600 dark:text-gray-400">Learning Mode</div>
            </div>
          </motion.div>

          {/* Skills Categories */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {skillCategories.map((category, index) => (
              <SkillCategory 
                key={category.title} 
                category={category} 
                index={index}
              />
            ))}
          </div>

          {/* Additional Skills Cloud */}
          <motion.div variants={itemVariants} className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
              Additional Technologies & Tools
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                'Redux', 'Next.js', 'GraphQL', 'Jest', 'Webpack', 'Babel', 
                'ESLint', 'Prettier', 'Figma', 'Adobe XD', 'Photoshop', 
                'Jira', 'Slack', 'Agile', 'Scrum', 'CI/CD'
              ].map((tech, index) => (
                <motion.span
                  key={tech}
                  className="px-4 py-2 bg-gray-100 dark:bg-dark-300 text-gray-700 dark:text-gray-300 rounded-full text-sm hover:bg-primary-100 dark:hover:bg-primary-900 hover:text-primary-700 dark:hover:text-primary-300 transition-colors cursor-pointer"
                  whileHover={{ scale: 1.1 }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  onMouseEnter={() => mouseEnterHandler(`${tech} - Always exploring new technologies!`)}
                  onMouseLeave={mouseLeaveHandler}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div variants={itemVariants} className="text-center mt-16">
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
              Interested in working together? Let's build something amazing!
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

export default Skills; 