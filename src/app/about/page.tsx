'use client';

import { motion } from 'framer-motion';
import { FiAward, FiCode, FiLayers, FiUsers } from 'react-icons/fi';
import { FaReact, FaNodeJs, FaDatabase } from 'react-icons/fa';
import { SiTypescript, SiTailwindcss, SiNextdotjs } from 'react-icons/si';
import { useEffect, useState } from 'react';

const AboutPage = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const stats = [
    { icon: <FiAward className="text-3xl" />, value: '5+', label: 'Years Experience' },
    { icon: <FiCode className="text-3xl" />, value: '50+', label: 'Projects Completed' },
    { icon: <FiLayers className="text-3xl" />, value: '30+', label: 'Technologies' },
    { icon: <FiUsers className="text-3xl" />, value: '40+', label: 'Happy Clients' }
  ];

  const skills = [
    { 
      name: 'Frontend', 
      items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
      icon: <FaReact className="text-blue-500" />
    },
    { 
      name: 'Backend', 
      items: ['Node.js', 'Express', 'NestJS', 'RESTful APIs'],
      icon: <FaNodeJs className="text-green-600" />
    },
    { 
      name: 'Database', 
      items: ['MongoDB', 'PostgreSQL', 'Firebase', 'Redis'],
      icon: <FaDatabase className="text-yellow-500" />
    }
  ];

  const techIcons = {
    'React': <FaReact className="text-blue-500 text-4xl" />,
    'Next.js': <SiNextdotjs className="text-black dark:text-white text-4xl" />,
    'TypeScript': <SiTypescript className="text-blue-600 text-4xl" />,
    'Tailwind CSS': <SiTailwindcss className="text-cyan-400 text-4xl" />,
    'Node.js': <FaNodeJs className="text-green-600 text-4xl" />,
    'MongoDB': <FaDatabase className="text-green-500 text-4xl" />
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <section className="py-20 md:py-32 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h1 
              variants={fadeInUp}
              className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6"
            >
              About <span className="text-[#DAA520]">Me</span>
            </motion.h1>
            <motion.p 
              variants={fadeInUp}
              className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
            >
              I'm a passionate developer dedicated to creating exceptional digital experiences.
            </motion.p>
          </motion.div>

          {/* Stats */}
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="text-[#DAA520] mb-3">{stat.icon}</div>
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</h3>
                <p className="text-gray-600 dark:text-gray-300">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Skills Section */}
          <div className="mb-20">
            <motion.h2 
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12"
            >
              My <span className="text-[#DAA520]">Skills</span>
            </motion.h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-center mb-4">
                    <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg mr-4">
                      {skill.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{skill.name}</h3>
                  </div>
                  <ul className="space-y-2">
                    {skill.items.map((item, i) => (
                      <li key={i} className="flex items-center text-gray-600 dark:text-gray-300">
                        <span className="w-2 h-2 bg-[#DAA520] rounded-full mr-2"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div className="mb-20">
            <motion.h2 
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12"
            >
              Tech <span className="text-[#DAA520]">Stack</span>
            </motion.h2>
            
            <motion.div 
              className="flex flex-wrap justify-center gap-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                visible: {
                  transition: {
                    staggerChildren: 0.1
                  }
                }
              }}
            >
              {Object.entries(techIcons).map(([tech, icon]) => (
                <motion.div
                  key={tech}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.1 }}
                  className="flex flex-col items-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="mb-2">{icon}</div>
                  <span className="text-gray-700 dark:text-gray-300 font-medium">{tech}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Call to Action */}
          <motion.div 
            className="bg-gradient-to-r from-[#DAA520] to-[#FFD700] rounded-2xl p-8 md:p-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">Let's Work Together!</h2>
            <p className="text-white/90 mb-8 max-w-2xl mx-auto">
              Have a project in mind? I'm always open to discussing product design work or partnership opportunities.
            </p>
            <a
              href="/contact"
              className="inline-block bg-white text-[#DAA520] px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-300"
            >
              Get In Touch
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;