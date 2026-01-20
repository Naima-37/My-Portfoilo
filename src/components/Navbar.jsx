import React from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import profileImg from '../assets/pic.jpg';

const Navbar = ({ theme, toggleTheme }) => {
    const navItems = [
        { name: 'HOME', href: '#home' },
        { name: 'ABOUT ME', href: '#aboutme' },
        { name: 'SKILLS', href: '#skill' },
        { name: 'PROJECTS', href: '#project' },
        { name: 'SERVICES', href: '#service' },
        { name: 'CONTACT', href: '#contact' },
    ];

    const isDark = theme === 'dark';

    return (
        <nav className="fixed w-full top-0 left-0 z-[100] bg-[var(--nav-bg)] backdrop-blur-md border-b border-black/5 dark:border-white/5 py-4 transition-all duration-500">
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                {/* Logo & Profile */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-3 group cursor-pointer"
                >
                    <div className="w-10 h-10 rounded-xl border border-black/10 dark:border-white/10 overflow-hidden flex items-center justify-center group-hover:border-accent-blue/50 transition-all">
                        <img src={profileImg} alt="logo" className="w-full h-full object-cover" />
                    </div>
                    <span className="text-xl font-heading font-black tracking-tighter uppercase transition-colors">
                        Naima
                    </span>
                </motion.div>

                {/* Navigation Links */}
                <div className="hidden lg:flex items-center gap-8">
                    {navItems.map((item, i) => (
                        <motion.a
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            key={item.name}
                            href={item.href}
                            whileHover={{ scale: 1.05, color: '#00A3FF' }}
                            className="text-[11px] font-black tracking-[0.15em] opacity-70 hover:opacity-100 transition-all relative group"
                        >
                            {item.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-accent-blue transition-all group-hover:w-full rounded-full"></span>
                        </motion.a>
                    ))}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-6">
                    <motion.button
                        whileHover={{ scale: 1.1, rotate: 15 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={(e) => {
                            e.preventDefault();
                            toggleTheme();
                        }}
                        className="w-10 h-10 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center hover:border-accent-blue hover:text-accent-blue transition-all bg-transparent cursor-pointer"
                        aria-label="Toggle Theme"
                    >
                        {isDark ? <Sun size={18} /> : <Moon size={18} />}
                    </motion.button>

                    <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href="#contact"
                        className="btn-blue !px-6 !py-2.5 shadow-none"
                    >
                        Let's Talk
                    </motion.a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
