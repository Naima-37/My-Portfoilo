import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Instagram, Linkedin } from 'lucide-react';
import profileImg from '../assets/pic.jpg';

const Hero = () => {
    const [roleIndex, setRoleIndex] = useState(0);
    const roles = ["UI/UX Developer", "Frontend Developer", "Web Designer", "React Expert"];

    useEffect(() => {
        const interval = setInterval(() => {
            setRoleIndex((prev) => (prev + 1) % roles.length);
        }, 4500);
        return () => clearInterval(interval);
    }, []);

    const titleText = "Hay! I'm Naima";

    const container = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.12, delayChildren: 0.04 * i },
        }),
    };

    const child = {
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
            },
        },
        hidden: {
            opacity: 0,
            y: 20,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
            },
        },
    };

    const danceEffect = {
        hover: {
            scale: 1.1,
            rotate: [0, -5, 5, -5, 5, 0],
            transition: { duration: 0.4 }
        }
    };

    const sentence = {
        hidden: { opacity: 1 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.05,
            },
        },
    };

    const letter = {
        hidden: { opacity: 0, y: 10 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.3 }
        },
    };

    const socials = [
        { Icon: Instagram, link: "https://www.instagram.com/naima32160?igsh=ZXk5aTZiMWd6NXc4", color: "#E4405F" },
        { Icon: Linkedin, link: "https://www.linkedin.com/in/naima-kanwal-b52424360/", color: "#0A66C2" },
        { Icon: Github, link: "https://github.com/naima-37", color: "currentColor" },
    ];

    return (
        <section id="home" className="min-h-screen flex items-center pt-20">
            <div className="grid md:grid-cols-2 gap-12 items-center w-full">
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="visible"
                    className="space-y-6 text-left"
                >
                    <motion.div variants={child} className="nav-pill inline-flex">Software Developer</motion.div>

                    <motion.h1
                        variants={container}
                        className="text-6xl md:text-8xl font-black leading-tight uppercase transition-colors flex flex-wrap gap-x-4"
                    >
                        {titleText.split(" ").map((word, index) => (
                            <motion.span
                                key={index}
                                variants={child}
                                whileHover="hover"
                                custom={index}
                            >
                                <motion.span
                                    variants={danceEffect}
                                    className={`inline-block cursor-default ${word === "Naima" ? "text-gradient-animate" : ""}`}
                                >
                                    {word}
                                </motion.span>
                            </motion.span>
                        ))}
                    </motion.h1>

                    <div className="min-h-[80px]">
                        <motion.div
                            variants={child}
                            className="text-3xl md:text-5xl font-black uppercase tracking-tight"
                        >
                            <span className="opacity-60">I'm a </span>
                            <div className="inline-block">
                                <AnimatePresence mode="wait">
                                    <motion.span
                                        key={roles[roleIndex]}
                                        variants={sentence}
                                        initial="hidden"
                                        animate="visible"
                                        exit={{ opacity: 0, transition: { duration: 0.2 } }}
                                        className={roles[roleIndex].includes("Developer") ? "text-gradient-animate" : "text-accent-blue"}
                                    >
                                        {roles[roleIndex].split("").map((char, index) => (
                                            <motion.span
                                                key={char + "-" + index}
                                                variants={letter}
                                                whileHover={{ y: -10, scale: 1.3, rotate: 10 }}
                                                className="inline-block cursor-default"
                                            >
                                                {char === " " ? "\u00A0" : char}
                                            </motion.span>
                                        ))}
                                    </motion.span>
                                </AnimatePresence>
                                <motion.span
                                    animate={{ opacity: [0, 1, 0] }}
                                    transition={{ duration: 0.8, repeat: Infinity }}
                                    className="inline-block w-[3px] h-[0.9em] bg-current align-middle ml-1"
                                />
                            </div>
                        </motion.div>
                    </div>

                    <motion.p variants={child} className="max-w-sm leading-relaxed text-sm opacity-90 transition-colors">
                        I create high-performance, visually stunning websites that deliver exceptional user experiences. Transforming your vision into digital reality.
                    </motion.p>

                    <motion.div variants={child} className="flex items-center gap-8 pt-4">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="btn-blue"
                        >
                            Get In Touch
                        </motion.button>
                        <div className="flex gap-4">
                            {socials.map(({ Icon, link, color }, i) => (
                                <motion.a
                                    whileHover={{
                                        y: -5,
                                        scale: 1.1,
                                        filter: "brightness(1.2)"
                                    }}
                                    key={i}
                                    href={link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        color: color,
                                        borderColor: color === "currentColor" ? "rgba(var(--accent-blue-rgb), 0.2)" : `${color}44`
                                    }}
                                    className="w-10 h-10 rounded-full border flex items-center justify-center transition-all hover:opacity-100 shadow-sm"
                                >
                                    <Icon size={18} />
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative flex justify-center"
                >
                    <div className="relative w-full max-w-md aspect-square rounded-[3rem] glass-card overflow-hidden shadow-2xl group transition-all float-slow">
                        <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/20 to-transparent"></div>
                        <img
                            src={profileImg}
                            alt="Naima Hero"
                            className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-[radial-gradient(currentColor_1px,transparent_1px)] [background-size:20px_20px] opacity-[0.05]"></div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
