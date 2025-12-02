'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants, Transition } from 'framer-motion';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const pathname = usePathname();

    const logoVariants: Variants = {
        initial: { scale: 1 },
        hover: {
            scale: 1.1,
            rotate: 5,
            transition: {
                duration: 0.5,
                rotate: {
                    type: "spring",
                    stiffness: 100,
                    damping: 10
                }
            } as Transition
        }
    };

    const letterVariants: Variants = {
        hidden: { opacity: 0, y: 20 },
        visible: (i: number) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: i * 0.1,
                type: "spring" as const,
                stiffness: 100
            }
        })
    };

    const navItemVariants: Variants = {
        hidden: { opacity: 0, y: -20 },
        visible: (i: number) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: 0.5 + (i * 0.1),
                type: "spring" as const,
                stiffness: 100
            }
        })
    };

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Projects', path: '/projects' },
        { name: 'Skills', path: '/skills' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <motion.header
            className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-sm' : 'bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16 md:h-20">
                    {/* Logo */}
                    <motion.div
                        className="flex-shrink-0"
                        initial="initial"
                        whileHover="hover"
                        animate="initial"
                    >
                        <Link
                            href="/"
                            className="flex items-center space-x-2"
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}
                        >
                            <motion.div
                                className="relative w-12 h-12 flex items-center justify-center"
                                variants={logoVariants}
                            >
                                {/* Animated Border */}
                                <motion.div
                                    className="absolute inset-0 rounded-full border-2 border-[#DAA520]"
                                    animate={{
                                        scale: isHovered ? [1, 1.1, 1] : 1,
                                        opacity: isHovered ? [0.5, 0.8, 0.5] : 0.5,
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: isHovered ? Infinity : 0,
                                        ease: "easeInOut"
                                    } as Transition}
                                />

                                {/* Logo Image */}
                                <motion.div
                                    className="relative z-10 w-10 h-10 rounded-full overflow-hidden bg-white dark:bg-gray-800 flex items-center justify-center"
                                    whileHover={{
                                        scale: 1.1,
                                        rotate: 10,
                                        transition: { type: "spring", stiffness: 400, damping: 10 }
                                    }}
                                >
                                    <motion.img
                                        src="/tesfaye.jpg"
                                        alt="HOPE Logo"
                                        className="w-full h-full object-cover"
                                        style={{ minWidth: '100%', minHeight: '100%' }}
                                        initial={{ scale: 1 }}
                                        animate={{
                                            rotate: isHovered ? [0, 5, -5, 5, -5, 0] : 0, // keyframes
                                            scale: isHovered ? 1.1 : 1
                                        }}
                                        transition={{
                                            duration: 0.6,
                                            type: "tween", // <--- changed from spring to tween
                                            ease: "easeInOut"
                                        }}
                                        onError={(e) => {
                                            const target = e.target as HTMLImageElement;
                                            target.style.display = 'none';
                                            target.nextElementSibling?.classList.remove('hidden');
                                        }}
                                    />
                                </motion.div>
                            </motion.div>

                            {/* Text Logo */}
                            <motion.span className="text-2xl font-bold bg-gradient-to-r from-[#DAA520] to-[#FFD700] bg-clip-text text-transparent">
                                {'Tesfaye Eshatu'.split('').map((letter, index) => (
                                    <motion.span
                                        key={index}
                                        custom={index}
                                        initial="hidden"
                                        animate="visible"
                                        variants={letterVariants}
                                        className="inline-block"
                                    >
                                        {letter}
                                    </motion.span>
                                ))}
                            </motion.span>
                        </Link>
                    </motion.div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        <AnimatePresence>
                            {navLinks.map((link, index) => (
                                <motion.div
                                    key={link.name}
                                    custom={index}
                                    initial="hidden"
                                    animate="visible"
                                    variants={navItemVariants}
                                    whileHover={{
                                        scale: 1.05,
                                        color: '#DAA520'
                                    }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <Link
                                        href={link.path}
                                        className={`px-3 py-2 text-sm font-medium transition-colors ${pathname === link.path
                                            ? 'text-[#DAA520] dark:text-[#FFD700]'
                                            : 'text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white'
                                            }`}
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                        </AnimatePresence>

                        <motion.button
                            className="ml-4 px-6 py-2 bg-gradient-to-r from-[#DAA520] to-[#FFD700] text-white rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300"
                            whileHover={{
                                scale: 1.05,
                                boxShadow: '0 10px 25px -5px rgba(218, 165, 32, 0.4)'
                            }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Let's Talk
                        </motion.button>
                    </nav>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white focus:outline-none"
                            aria-expanded="false"
                        >
                            <span className="sr-only">Open main menu</span>
                            {!isMenuOpen ? (
                                <svg
                                    className="h-6 w-6"
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            ) : (
                                <svg
                                    className="h-6 w-6"
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{
                            opacity: 1,
                            height: 'auto',
                            transition: { duration: 0.3 }
                        }}
                        exit={{
                            opacity: 0,
                            height: 0,
                            transition: {
                                duration: 0.3,
                                height: { delay: 0.1 }
                            }
                        }}
                        className="md:hidden overflow-hidden"
                    >
                        <div className="px-2 pt-2 pb-3 space-y-1 bg-white dark:bg-gray-900">
                            {navLinks.map((link, index) => (
                                <motion.div
                                    key={link.name}
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    exit={{ x: -20, opacity: 0 }}
                                    transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                                >
                                    <Link
                                        href={link.path}
                                        onClick={() => setIsMenuOpen(false)}
                                        className={`block px-3 py-2 rounded-md text-base font-medium ${pathname === link.path
                                            ? 'bg-gray-100 text-[#DAA520] dark:bg-gray-800 dark:text-[#FFD700]'
                                            : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
                                            }`}
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                            <motion.button
                                className="w-full mt-4 px-4 py-3 bg-gradient-to-r from-[#DAA520] to-[#FFD700] text-white rounded-lg font-medium"
                                whileTap={{ scale: 0.98 }}
                            >
                                Let's Talk
                            </motion.button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
