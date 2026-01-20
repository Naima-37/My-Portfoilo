import React from 'react';
import { motion } from 'framer-motion';
import {
    Code2,
    Palette,
    Layout,
    Cpu,
    Smartphone,
    Figma
} from 'lucide-react';

const Skills = () => {
    const skills = [
        {
            name: 'HTML5',
            progress: 100,
            color: 'blue',
            icon: <Layout className="w-6 h-6" />,
            glow: '#00A3FF'
        },
        {
            name: 'CSS3',
            progress: 100,
            color: 'magenta',
            icon: <Palette className="w-6 h-6" />,
            glow: '#FF00E5'
        },
        {
            name: 'JavaScript',
            progress: 85,
            color: 'blue',
            icon: <Code2 className="w-6 h-6" />,
            glow: '#F7DF1E'
        },
        {
            name: 'React.js',
            progress: 80,
            color: 'magenta',
            icon: <Cpu className="w-6 h-6" />,
            glow: '#61DAFB'
        },
        {
            name: 'Tailwind CSS',
            progress: 95,
            color: 'blue',
            icon: <Smartphone className="w-6 h-6" />,
            glow: '#38BDF8'
        },
        {
            name: 'Figma',
            progress: 75,
            color: 'magenta',
            icon: <Figma className="w-6 h-6" />,
            glow: '#F24E1E'
        },
    ];

    return (
        <section id="skill" className="py-20">
            <div className="text-center mb-16 space-y-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ scale: 1.1, rotate: [0, -2, 2, -2, 2, 0] }}
                    viewport={{ once: true }}
                    className="nav-pill inline-flex cursor-default"
                >
                    Technical Skills
                </motion.div>
                <motion.h2
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={{
                        visible: { transition: { staggerChildren: 0.1 } },
                        hidden: {}
                    }}
                    className="text-4xl md:text-5xl font-black uppercase tracking-tight text-center flex justify-center flex-wrap gap-x-3 cursor-default"
                >
                    {["My", "Experience"].map((word, i) => (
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

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {skills.map((skill, i) => (
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.6 }}
                        key={i}
                        className="glass-card p-6 rounded-3xl group"
                        style={{ '--glow-color': skill.glow }}
                    >
                        <div className="skill-glow" />

                        <div className="relative z-10 space-y-6">
                            <div className="flex justify-between items-start">
                                <div className={`p-3 rounded-2xl bg-opacity-10 ${skill.color === 'blue' ? 'bg-blue-500 text-blue-500' : 'bg-pink-500 text-pink-500'} group-hover:scale-110 transition-transform duration-300`}>
                                    {skill.icon}
                                </div>
                                <span className={`text-sm font-black ${skill.color === 'blue' ? 'text-blue-500' : 'text-pink-500'}`}>
                                    {skill.progress}%
                                </span>
                            </div>

                            <div className="space-y-3">
                                <h3 className="text-lg font-black uppercase tracking-wider opacity-90">
                                    {skill.name}
                                </h3>
                                <div className="progress-bg transition-colors">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${skill.progress}%` }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                                        className={skill.color === 'blue' ? 'progress-fill-blue' : 'progress-fill-magenta'}
                                    ></motion.div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Skills;
