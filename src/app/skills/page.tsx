'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Code, Server, Cpu, Database, GitBranch, Terminal, Layout, Smartphone, CpuIcon, Code2 } from 'lucide-react';

interface SkillCategory {
  category: string;
  icon: React.ReactNode;
  skills: { name: string; level: number; icon?: React.ReactNode }[];
}

const skillData: SkillCategory[] = [
  {
    category: 'Frontend',
    icon: <Layout className="w-6 h-6 text-[#DAA520]" />,
    skills: [
      { name: 'React', level: 90, icon: <Code2 className="w-4 h-4" /> },
      { name: 'Next.js', level: 85, icon: <Cpu className="w-4 h-4" /> },
      { name: 'TypeScript', level: 80, icon: <Code className="w-4 h-4" /> },
      { name: 'Tailwind CSS', level: 92, icon: <Layout className="w-4 h-4" /> },
    ],
  },
  {
    category: 'Backend',
    icon: <Server className="w-6 h-6 text-[#DAA520]" />,
    skills: [
      { name: 'Node.js', level: 85, icon: <Terminal className="w-4 h-4" /> },
      { name: 'Express.js', level: 80, icon: <Code2 className="w-4 h-4" /> },
      { name: 'PHP', level: 75, icon: <Code className="w-4 h-4" /> },
      { name: 'MongoDB', level: 85, icon: <Database className="w-4 h-4" /> },
    ],
  },
  {
    category: 'Tools & Others',
    icon: <CpuIcon className="w-6 h-6 text-[#DAA520]" />,
    skills: [
      { name: 'Git & GitHub', level: 90, icon: <GitBranch className="w-4 h-4" /> },
      { name: 'Postman', level: 85, icon: <Code2 className="w-4 h-4" /> },
      { name: 'Docker', level: 70, icon: <CpuIcon className="w-4 h-4" /> },
      { name: 'Linux', level: 65, icon: <Terminal className="w-4 h-4" /> },
    ],
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function SkillList() {
  return (
    <div className="relative max-w-6xl mx-auto py-16 px-4 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 -z-10 opacity-5">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNkYWE1MjAiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMjAgMGMxMSA0IDIwIDEzIDIwIDI0cy05IDIwLTIwIDIwUzAgMzUgMCAyNCA5IDQgMjAgMHoiLz48L2c+PC9nPjwvc3ZnPg==')]" />
      </div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <motion.h1
          className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#DAA520] via-[#FFD700] to-[#FFA500] bg-clip-text text-transparent"
          animate={{
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            backgroundSize: '200% 200%',
            display: 'inline-block',
          }}
        >
          My Skills
        </motion.h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Technologies I use to build modern, fast and beautiful applications.
        </p>
      </motion.div>

      {/* Skill Categories */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence>
          {skillData.map((category, index) => (
            <motion.div
              key={index}
              variants={item}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="group relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border border-white/20 
              dark:border-gray-700/30 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300
              hover:ring-2 hover:ring-[#DAA520]/30 dark:hover:ring-[#FFD700]/30 overflow-hidden"
            >
              {/* Decorative element */}
              <div className="absolute top-0 right-0 w-32 h-32 -mr-10 -mt-10 bg-[#DAA520]/5 dark:bg-[#FFD700]/5 rounded-full transition-all duration-500 group-hover:scale-150" />

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-[#DAA520]/10 dark:bg-[#FFD700]/10 rounded-lg">
                    {category.icon}
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {category.category}
                  </h2>
                </div>

                <div className="space-y-5">
                  {category.skills.map((skill, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + (index * 0.1) + (idx * 0.05) }}
                      className="group-hover:opacity-100 transition-opacity duration-300"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className="text-[#DAA520] dark:text-[#FFD700]">
                            {skill.icon}
                          </span>
                          <span className="font-medium text-gray-800 dark:text-gray-200">
                            {skill.name}
                          </span>
                        </div>
                        <span className="text-sm font-semibold text-[#DAA520] dark:text-[#FFD700]">
                          {skill.level}%
                        </span>
                      </div>

                      <div className="w-full h-2 bg-gray-200/80 dark:bg-gray-700/50 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-[#DAA520] to-[#FFD700]"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 1.2,
                            delay: 0.3 + (idx * 0.05),
                            type: 'spring',
                            stiffness: 100,
                            damping: 10
                          }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
