'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiArrowRight, FiCode, FiLayers, FiSmartphone, FiAward, FiBriefcase, FiUsers } from 'react-icons/fi';

const skills = [
  'React', 'Next.js', 'TypeScript', 'Tailwind CSS',
  'Node.js', 'Express', 'MongoDB', 'Figma',
  'GraphQL', 'Docker', 'AWS', 'Git'
];

const services = [
  {
    icon: <FiCode className="w-6 h-6 text-[#DAA520]" />,
    title: 'Web Development',
    description: 'Building responsive and scalable web applications using modern technologies.'
  },
  {
    icon: <FiSmartphone className="w-6 h-6 text-[#DAA520]" />,
    title: 'Mobile Development',
    description: 'Creating cross-platform mobile applications with React Native.'
  },
  {
    icon: <FiLayers className="w-6 h-6 text-[#DAA520]" />,
    title: 'UI/UX Design',
    description: 'Designing intuitive and beautiful user interfaces that enhance user experience.'
  }
];

const stats = [
  { value: '4+', label: 'Years Experience', icon: <FiBriefcase className="w-6 h-6" /> },
  { value: '30+', label: 'Projects Completed', icon: <FiLayers className="w-6 h-6" /> },
  { value: '30+', label: 'Happy Clients', icon: <FiUsers className="w-6 h-6" /> },
  { value: '1+', label: 'Awards Won', icon: <FiAward className="w-6 h-6" /> }
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    document.addEventListener('scroll', handleScroll, { passive: true });
    return () => document.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
          ? 'bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-md py-2'
          : 'bg-transparent py-4'
        }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex-shrink-0"
          >
            <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-[#DAA520] to-[#FFD700] bg-clip-text text-transparent">
              Portfolio
            </Link>
          </motion.div>

          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              {['Home', 'About', 'Services', 'Projects', 'Contact'].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index, duration: 0.3 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    href={`#${item.toLowerCase()}`}
                    className="text-gray-700 dark:text-gray-300 hover:text-[#DAA520] dark:hover:text-[#FFD700] font-medium transition-colors duration-200"
                  >
                    {item}
                  </Link>
                </motion.div>
              ))}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-[#DAA520] to-[#FFD700] text-white px-6 py-2 rounded-full font-medium hover:opacity-90 transition-opacity"
              >
                Get in Touch
              </motion.button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button className="text-gray-700 dark:text-gray-300 hover:text-[#DAA520] focus:outline-none">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [currentSkill, setCurrentSkill] = useState(0);

  useEffect(() => {
    setMounted(true);

    const interval = setInterval(() => {
      setCurrentSkill((prev) => (prev + 1) % skills.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Animation variants
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } },
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 overflow-hidden relative">
      <Navbar />
      {/* Floating Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30"
            style={{
              width: Math.random() * 200 + 100 + 'px',
              height: Math.random() * 200 + 100 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              filter: 'blur(30px)',
              opacity: 0.1,
              animation: `float ${Math.random() * 12 + 8}s linear infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center px-4 pt-24 pb-16 md:py-0">
        <div className="max-w-7xl mx-auto w-full">
          <motion.div
            className="text-center lg:text-left lg:flex lg:items-center lg:justify-between lg:gap-12"
            variants={container}
            initial="hidden"
            animate="show"
          >
            <div className="lg:w-1/2">
              <motion.div variants={item} className="mb-6">
                <span className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 text-sm font-medium">
                  <FiCode className="mr-2" /> Full Stack Developer
                </span>
              </motion.div>

              <motion.h1
                className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight"
                variants={item}
              >
                Hi, I'm <span className="bg-gradient-to-r from-[#DAA520] to-[#FFD700] bg-clip-text text-transparent">Tesfaye Eshatu</span>
              </motion.h1>

              <motion.div
                className="text-2xl md:text-3xl font-semibold text-gray-700 dark:text-gray-300 mb-8 h-12 relative"
                variants={item}
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentSkill}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                    className="absolute left-0 right-0 lg:max-w-2xl lg:text-left"
                  >
                    {skills[currentSkill]} Developer
                  </motion.span>
                </AnimatePresence>
              </motion.div>

              <motion.p
                className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
                variants={item}
              >
                I craft exceptional digital experiences with cutting-edge web technologies.
                Let's turn your ideas into reality with clean, efficient, and user-centric applications.
              </motion.p>

              <motion.div
                className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 mb-12"
                variants={item}
              >
                <Link
                  href="/projects"
                  className="group relative px-8 py-4 bg-gradient-to-r from-[#DAA520] to-[#FFD700] text-white font-medium rounded-lg overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/30"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    View My Work
                    <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>

                <Link
                  href="/contact"
                  className="px-8 py-4 border-2 border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-medium rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Let's Talk
                </Link>
              </motion.div>

            </div>

            <motion.div
              className="mt-16 lg:mt-0 lg:w-1/2 flex justify-center"
              variants={item}
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-[#DAA520] to-[#FFD700] rounded-3xl opacity-50 blur-xl pointer-events-none"></div>
                <div className="relative bg-white dark:bg-gray-800 p-1 rounded-2xl shadow-2xl overflow-hidden">
                  <img
                    src="/tesfaye.jpg"
                    alt="Tesfaye Eshatu"
                    className="w-full h-auto max-w-md mx-auto rounded-2xl transform transition-transform duration-500 hover:scale-105"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = 'https://via.placeholder.com/400x500/1a1a2e/e94560?text=Tesfaye+Eshatu';
                    }}
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white dark:bg-gray-900 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg"
              >
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 mb-4">
                  {stat.icon}
                </div>
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{stat.value}</h3>
                <p className="text-gray-600 dark:text-gray-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
      `}</style>
    </div>
  );
}
