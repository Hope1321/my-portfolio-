'use client';

import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { useState } from 'react';

const ContactPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<{
        success: boolean;
        message: string;
    } | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus(null);

        try {
            // Here you would typically make an API call to your backend
            // For now, we'll simulate a successful submission
            await new Promise(resolve => setTimeout(resolve, 1000));

            setSubmitStatus({
                success: true,
                message: 'Your message has been sent successfully! I\'ll get back to you soon.'
            });

            // Reset form
            setFormData({ name: '', email: '', message: '' });
        } catch (error) {
            setSubmitStatus({
                success: false,
                message: 'Something went wrong. Please try again later.'
            });
        } finally {
            setIsSubmitting(false);
        }
    };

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
                    Get In Touch
                </motion.h1>
                <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                    Have a project in mind or want to chat? Feel free to reach out!
                </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Contact Information */}
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="space-y-8"
                >
                    <motion.div variants={item} className="space-y-1">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Contact Information</h2>
                        <p className="text-gray-600 dark:text-gray-300">
                            Fill out the form or reach out through these channels
                        </p>
                    </motion.div>

                    <motion.div variants={item} className="space-y-6">
                        <div className="flex items-start space-x-4">
                            <div className="p-2 bg-[#DAA520]/10 dark:bg-[#FFD700]/10 rounded-lg">
                                <Mail className="w-6 h-6 text-[#DAA520] dark:text-[#FFD700]" />
                            </div>
                            <div>
                                <h3 className="font-medium text-gray-900 dark:text-white">Email</h3>
                                <a
                                    href="mailto:your.email@example.com"
                                    className="text-gray-600 dark:text-gray-300 hover:text-[#DAA520] dark:hover:text-[#FFD700] transition-colors"
                                >
                                    your.tesfayeeshatu@5gmail.com
                                </a>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <div className="p-2 bg-[#DAA520]/10 dark:bg-[#FFD700]/10 rounded-lg">
                                <Phone className="w-6 h-6 text-[#DAA520] dark:text-[#FFD700]" />
                            </div>
                            <div>
                                <h3 className="font-medium text-gray-900 dark:text-white">Phone</h3>
                                <a
                                    href="tel:+251924584409"
                                    className="text-gray-600 dark:text-gray-300 hover:text-[#DAA520] dark:hover:text-[#FFD700] transition-colors"
                                >
                                    +1 (234) 567-890
                                </a>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <div className="p-2 bg-[#DAA520]/10 dark:bg-[#FFD700]/10 rounded-lg">
                                <MapPin className="w-6 h-6 text-[#DAA520] dark:text-[#FFD700]" />
                            </div>
                            <div>
                                <h3 className="font-medium text-gray-900 dark:text-white">Location</h3>
                                <p className="text-gray-600 dark:text-gray-300">
                                    City, Country
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        variants={item}
                        className="pt-6 border-t border-gray-200 dark:border-gray-700"
                    >
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Follow Me</h3>
                        <div className="flex space-x-4">
                            {[
                                { name: 'GitHub', url: 'https://github.com' },
                                { name: 'LinkedIn', url: 'https://linkedin.com' },
                                { name: 'Twitter', url: 'https://twitter.com' },
                            ].map((social, index) => (
                                <motion.a
                                    key={index}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-[#DAA520]/10 dark:hover:bg-[#FFD700]/10 hover:text-[#DAA520] dark:hover:text-[#FFD700] transition-colors"
                                    whileHover={{ y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <span className="sr-only">{social.name}</span>
                                    {social.name === 'GitHub' && <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" /></svg>}
                                    {social.name === 'LinkedIn' && <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>}
                                    {social.name === 'Twitter' && <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>}
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>

                {/* Contact Form */}
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="bg-white dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl shadow-xl p-6 border border-white/20 dark:border-gray-700/30"
                >
                    <motion.h2
                        variants={item}
                        className="text-2xl font-bold text-gray-900 dark:text-white mb-2"
                    >
                        Send Me a Message
                    </motion.h2>

                    <motion.p variants={item} className="text-gray-600 dark:text-gray-300 mb-8">
                        I'll get back to you as soon as possible
                    </motion.p>

                    {submitStatus && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`p-4 mb-6 rounded-lg ${submitStatus.success
                                    ? 'bg-green-50 dark:bg-green-900/30 text-green-800 dark:text-green-200'
                                    : 'bg-red-50 dark:bg-red-900/30 text-red-800 dark:text-red-200'
                                }`}
                        >
                            {submitStatus.message}
                        </motion.div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <motion.div variants={item}>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Name
                            </label>
                            <div className="relative">
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-2.5 bg-white dark:bg-gray-800/50 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#DAA520] dark:focus:ring-[#FFD700] focus:border-transparent transition-all duration-200"
                                    placeholder="Your name"
                                />
                            </div>
                        </motion.div>

                        <motion.div variants={item}>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Email
                            </label>
                            <div className="relative">
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-2.5 bg-white dark:bg-gray-800/50 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#DAA520] dark:focus:ring-[#FFD700] focus:border-transparent transition-all duration-200"
                                    placeholder="your.email@example.com"
                                />
                            </div>
                        </motion.div>

                        <motion.div variants={item}>
                            <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Message
                            </label>
                            <div className="relative">
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={5}
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-2.5 bg-white dark:bg-gray-800/50 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#DAA520] dark:focus:ring-[#FFD700] focus:border-transparent transition-all duration-200 resize-none"
                                    placeholder="Your message here..."
                                />
                            </div>
                        </motion.div>

                        <motion.div variants={item} className="pt-2">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className={`w-full flex items-center justify-center px-6 py-3.5 rounded-lg font-medium text-white ${isSubmitting
                                        ? 'bg-gray-400 dark:bg-gray-600 cursor-not-allowed'
                                        : 'bg-gradient-to-r from-[#DAA520] to-[#FFD700] hover:opacity-90 transition-opacity'
                                    }`}
                            >
                                {isSubmitting ? (
                                    'Sending...'
                                ) : (
                                    <>
                                        <Send className="w-5 h-5 mr-2" />
                                        Send Message
                                    </>
                                )}
                            </button>
                        </motion.div>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default ContactPage;
