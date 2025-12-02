'use client';

import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiSend } from 'react-icons/fi';
import Link from 'next/link';

const socialLinks = [
    { icon: <FiGithub />, url: 'https://github.com/Hope1321', name: 'GitHub' },
    { icon: <FiLinkedin />, url: 'https://linkedin.com/in/yourusername', name: 'LinkedIn' },
    { icon: <FiSend />, url: 'https://t.me/Hope_Software', name: 'Telegram' },
    { icon: <FiMail />, url: 'mailto:tesfayeeshatu5@gmail.com', name: 'Email' },
];

const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
];

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 py-16 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

                    {/* Branding */}
                    <div>
                        <h2 className="text-2xl font-bold text-white mb-4 bg-gradient-to-r from-[#DAA520] to-[#FFD700] bg-clip-text text-transparent">
                            Tesfaye Eshatu
                        </h2>
                        <p className="text-gray-400 leading-relaxed">
                            Crafting clean, modern, and user-centric digital experiences. Let's build something amazing together.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-4">Navigation</h3>
                        <ul className="space-y-2">
                            {navLinks.map((link, index) => (
                                <li key={index}>
                                    <Link
                                        href={link.path}
                                        className="hover:text-[#DAA520] transition-colors duration-300"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social Links */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-4">Connect</h3>
                        <div className="flex space-x-4">
                            {socialLinks.map((social, index) => (
                                <motion.a
                                    key={index}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 rounded-full bg-gray-800 hover:bg-[#DAA520] transition-colors duration-300"
                                    whileHover={{ scale: 1.1 }}
                                    aria-label={social.name}
                                >
                                    {social.icon}
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
                        <p className="text-gray-400 mb-2">Email:</p>
                        <a
                            href="mailto:tesfayeeshatu5@gmail.com"
                            className="text-[#DAA520] hover:underline transition-all"
                        >
                            your.email@example.com
                        </a>
                        <p className="text-gray-400 mt-4">Phone:</p>
                        <a
                            href="tel:+251900000000"
                            className="hover:text-[#DAA520] transition-colors"
                        >
                            +251 900 000 000
                        </a>
                    </div>

                </div>

                {/* Footer Bottom */}
                <div className="mt-12 border-t border-gray-800 pt-6 text-center text-gray-500 text-sm">
                    © {new Date().getFullYear()} Tesfaye Eshatu. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
