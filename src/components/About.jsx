import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import profileImg from '../assets/pic2.jpg';

const About = () => {
    const stats = [
        { label: 'Google Review', value: '50+' },
        { label: 'Year Experience', value: '1+' },
        { label: 'Projects Done', value: '25+' },
    ];

    return (
        <section id="aboutme" className="relative overflow-visible">
            <div className="absolute top-1/2 -right-20 -translate-y-1/2 w-48 h-48 opacity-20 pointer-events-none">
                <SunburstPattern />
            </div>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative group"
                >
                    <div className="absolute -bottom-16 -left-16 w-64 h-64 opacity-30">
                        <SunburstPattern />
                    </div>

                    <div className="relative z-10 w-full aspect-[4/5] rounded-[2.5rem] glass-card overflow-hidden shadow-2xl transition-all">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/10 dark:from-black/40 to-transparent"></div>
                        <img
                            src={profileImg}
                            alt="Naima About"
                            className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_rgba(0,163,255,0.15),transparent_70%)]"></div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="space-y-8 relative z-10"
                >
                    <div className="nav-pill inline-flex uppercase">About Us</div>
                    <motion.h2
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={{
                            visible: { transition: { staggerChildren: 0.1 } },
                            hidden: {}
                        }}
                        className="text-4xl md:text-5xl font-black uppercase tracking-tight leading-[1.1] flex flex-wrap gap-x-2"
                    >
                        {"I am available for".split(" ").map((word, i) => (
                            <motion.span
                                key={i}
                                variants={{
                                    visible: { opacity: 1, y: 0 },
                                    hidden: { opacity: 0, y: 20 }
                                }}
                            >
                                {word}
                            </motion.span>
                        ))}
                        <br className="w-full" />
                        <motion.span
                            variants={{
                                visible: { opacity: 1, y: 0 },
                                hidden: { opacity: 0, y: 20 }
                            }}
                            className="text-gradient-animate"
                        >
                            UI UX Design
                        </motion.span>
                        <motion.span
                            variants={{
                                visible: { opacity: 1, y: 0 },
                                hidden: { opacity: 0, y: 20 }
                            }}
                        >
                            Project
                        </motion.span>
                    </motion.h2>
                    <p className="opacity-90 text-sm leading-relaxed max-w-xl transition-colors">
                        I'm a dedicated developer with over 1 year of experience in crafting modern web solutions. My expertise lies in HTML, CSS, JavaScript, and React, with a focus on clean code and pixel-perfect design.
                    </p>
                    <div className="grid grid-cols-3 gap-4 pt-4">
                        {stats.map((stat, i) => (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                key={i}
                                className="p-6 rounded-2xl glass-card hover:border-accent-blue/40 transition-all shadow-sm dark:shadow-none"
                            >
                                <h4 className="text-2xl font-black transition-colors">{stat.value}</h4>
                                <p className="opacity-60 text-[9px] font-bold uppercase tracking-widest mt-1 leading-tight">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                    <div className="pt-6">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="btn-blue flex items-center gap-2 group"
                        >
                            Get In Touch
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </motion.button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

const SunburstPattern = () => (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {Array.from({ length: 36 }).map((_, i) => (
            <line
                key={i}
                x1="50" y1="50" x2="100" y2="50"
                stroke="currentColor" strokeWidth="0.5" strokeDasharray="1 3"
                className="text-[#00A3FF] opacity-50"
                transform={`rotate(${i * 10} 50 50)`}
            />
        ))}
    </svg>
);

export default About;
