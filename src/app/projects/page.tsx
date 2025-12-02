'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const projects = [
  {
    title: 'AI Tutor System',
    description: 'A complete AI-powered learning platform with chatbot, analytics, content generation, and quiz engine.',
    image: '/projects/ai-tutor.jpg',
    tech: ['Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'Tailwind'],
    demo: '#',
    github: '#',
  },
  {
    title: 'Student Management System',
    description: 'PHP + MySQL system for managing students, marks, ranking, and performance analytics.',
    image: '/projects/student-system.jpg',
    tech: ['PHP', 'MySQL', 'Bootstrap'],
    demo: '#',
    github: '#',
  },
  {
    title: 'ESP32 IoT Dashboard',
    description: 'Real-time IoT dashboard displaying temperature, humidity, and sensor activity using ESP32.',
    image: '/projects/iot-dashboard.jpg',
    tech: ['ESP32', 'Firebase', 'React', 'Chart.js'],
    demo: '#',
    github: '#',
  },
];

export default function ProjectsPage() {
  return (
    <div className="min-h-screen py-20 px-6 bg-gray-50 dark:bg-gray-900">
      {/* Page Title */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-4xl md:text-5xl font-bold text-center 
        bg-gradient-to-r from-[#DAA520] to-[#FFD700] bg-clip-text text-transparent"
      >
        My Projects
      </motion.h1>

      <p className="text-center mt-4 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
        Here are some of the most important and professional projects I have built.
      </p>

      {/* Projects Grid */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            className="relative bg-white/10 dark:bg-gray-800/10 backdrop-blur-xl rounded-2xl shadow-lg 
            border border-white/20 dark:border-gray-700/20 overflow-hidden p-5 group"
          >
            {/* Project Image */}
            <motion.div
              className="relative w-full h-48 rounded-xl overflow-hidden"
              whileHover={{ scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 200 }}
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
              />
            </motion.div>

            {/* Project Title */}
            <h2 className="text-2xl font-bold mt-4 text-gray-900 dark:text-white">
              {project.title}
            </h2>

            {/* Description */}
            <p className="mt-2 text-gray-600 dark:text-gray-300 text-sm">
              {project.description}
            </p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mt-4">
              {project.tech.map((t, i) => (
                <span
                  key={i}
                  className="px-3 py-1 text-xs bg-white/20 dark:bg-gray-700/20 
                  rounded-full text-gray-800 dark:text-gray-200"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex justify-between mt-6">
              <motion.a
                href={project.demo}
                whileHover={{ scale: 1.05 }}
                className="px-4 py-2 rounded-lg text-white bg-[#DAA520] hover:bg-[#e8b63c]"
              >
                Live Demo
              </motion.a>

              <motion.a
                href={project.github}
                whileHover={{ scale: 1.05 }}
                className="px-4 py-2 rounded-lg border border-[#DAA520] text-[#DAA520]"
              >
                GitHub
              </motion.a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
