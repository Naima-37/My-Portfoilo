import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

// Import project images
import companyImg from '../assets/company.jpeg';
import dasImg from '../assets/das.jpeg';
import carImg from '../assets/car.png';
import weatherImg from '../assets/weather.jpeg';
import ecommerceImg from '../assets/e-commerence.avif';
import birthdayImg from '../assets/birthday.avif';

const Projects = () => {
    const projects = [
        {
            title: 'Tech Maria',
            category: 'Company Website',
            image: companyImg,
            link: 'https://naima-37.github.io/company/'
        },
        {
            title: 'Talented Community',
            category: 'Admin-Dashboard',
            image: dasImg,
            link: 'https://naima-37.github.io/talented-community-Adim-Dashboard/'
        },
        {
            title: 'Orange Auto',
            category: 'Automotive Services',
            image: carImg,
            link: 'https://naima-37.github.io/orange-auto/'
        },
        {
            title: 'Weather App',
            category: 'Real-time API project',
            image: weatherImg,
            link: 'https://weather-livid-omega.vercel.app/'
        },
        {
            title: 'E-Commerce Shop',
            category: 'Modern Storefront',
            image: ecommerceImg,
            link: 'https://naima-37.github.io/E-commerence/'
        },
        {
            title: 'Birthday Gift',
            category: 'Gifting App Design',
            image: birthdayImg,
            link: 'https://naima-37.github.io/happybirthday-main/'
        },
    ];

    return (
        <section id="project">
            <div className="text-center mb-10 space-y-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.1, rotate: [0, -2, 2, -2, 2, 0] }}
                    viewport={{ once: true }}
                    className="nav-pill inline-flex cursor-default"
                >
                    Portfolio
                </motion.div>
                <motion.h2
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={{
                        visible: { transition: { staggerChildren: 0.1 } },
                        hidden: {}
                    }}
                    className="text-4xl md:text-5xl font-black uppercase tracking-tight flex justify-center flex-wrap gap-x-3 cursor-default"
                >
                    {["Recent", "Project"].map((word, i) => (
                        <motion.span
                            key={i}
                            variants={{ visible: { opacity: 1, y: 0 }, hidden: { opacity: 0, y: 20 } }}
                            whileHover={{ scale: 1.1, rotate: [0, -5, 5, -5, 5, 0], transition: { duration: 0.4 } }}
                            className={i === 1 ? "text-gradient-animate" : ""}
                        >
                            {word}
                        </motion.span>
                    ))}
                </motion.h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, i) => (
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        whileHover={{ y: -10 }}
                        key={i}
                        className="group glass-card rounded-[2rem] overflow-hidden hover:border-accent-blue/30 transition-all duration-500 shadow-sm dark:shadow-none"
                    >
                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="block cursor-pointer">
                            <div className="h-48 bg-black/5 dark:bg-white/5 flex items-center justify-center overflow-hidden transition-colors border-b border-black/5 dark:border-white/5">
                                <motion.img
                                    whileHover={{ scale: 1.1 }}
                                    transition={{ duration: 0.6 }}
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                                />
                            </div>
                        </a>
                        <div className="p-8 flex items-center justify-between">
                            <div>
                                <h3 className="text-lg font-black transition-colors uppercase tracking-tight mb-1">{project.title}</h3>
                                <p className="opacity-60 text-[10px] uppercase font-bold tracking-widest">{project.category}</p>
                            </div>
                            <motion.a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ rotate: 135, scale: 1.1, backgroundColor: '#008be0' }}
                                style={{ backgroundColor: '#00A3FF' }}
                                className="w-10 h-10 rounded-full flex items-center justify-center text-white transition-all duration-300 shadow-lg shadow-blue-500/40 border-none outline-none"
                            >
                                <ChevronRight size={20} color="white" />
                            </motion.a>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Projects;
