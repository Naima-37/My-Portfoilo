import React from 'react';
import { motion } from 'framer-motion';
import { Code2, PenTool, Layout } from 'lucide-react';

const Services = () => {
    const services = [
        {
            title: 'Frontend Development',
            desc: 'Top quality websites for small devices through to large monitors as required.',
            icon: <Code2 size={24} style={{ color: '#00A3FF' }} />
        },
        {
            title: 'Creative Web Design',
            desc: 'Top quality websites for small devices through to large monitors as required.',
            icon: <PenTool size={24} style={{ color: '#00A3FF' }} />
        },
        {
            title: 'Responsive Design',
            desc: 'Top quality websites for small devices through to large monitors as required.',
            icon: <Layout size={24} style={{ color: '#00A3FF' }} />
        },
    ];

    return (
        <section id="service">
            <div className="text-center mb-10 space-y-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ scale: 1.1, rotate: [0, -2, 2, -2, 2, 0] }}
                    viewport={{ once: true }}
                    className="nav-pill inline-flex cursor-default"
                >
                    Services
                </motion.div>
                <motion.h2
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={{
                        visible: { transition: { staggerChildren: 0.1 } },
                        hidden: {}
                    }}
                    className="text-3xl md:text-4xl font-black uppercase tracking-tight text-center flex justify-center flex-wrap gap-x-3 cursor-default"
                >
                    {"Design Services I Am Providing".split(" ").map((word, i) => (
                        <motion.span
                            key={i}
                            variants={{ visible: { opacity: 1, y: 0 }, hidden: { opacity: 0, y: 20 } }}
                            whileHover={{ scale: 1.1, rotate: [0, -5, 5, -5, 5, 0], transition: { duration: 0.4 } }}
                            className={word === "Providing" ? "text-gradient-animate" : ""}
                        >
                            {word}
                        </motion.span>
                    ))}
                </motion.h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {services.map((item, i) => (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        whileHover={{ y: -10 }}
                        key={i}
                        className="glass-card p-10 rounded-[2.5rem] transition-all group shadow-sm dark:shadow-none hover:bg-black/[0.04] dark:hover:bg-white/[0.04]"
                    >
                        <motion.div
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.8 }}
                            className="mb-8 p-5 rounded-2xl bg-[#00A3FF]/10 dark:bg-[#00A3FF]/20 inline-block transition-transform"
                        >
                            {item.icon}
                        </motion.div>
                        <h3 className="text-xl font-black mb-4 uppercase tracking-tight">{item.title}</h3>
                        <p className="opacity-70 text-sm leading-relaxed transition-colors">
                            {item.desc}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Services;
