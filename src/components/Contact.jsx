import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
    return (
        <section id="contact" className="text-center space-y-8 py-12">
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.1, rotate: [0, -2, 2, -2, 2, 0] }}
                viewport={{ once: true }}
                className="nav-pill inline-flex cursor-default"
            >
                Contact
            </motion.div>
            <motion.h2
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                    visible: { transition: { staggerChildren: 0.1 } },
                    hidden: {}
                }}
                className="text-4xl md:text-7xl font-black uppercase tracking-tighter leading-tight flex flex-wrap justify-center gap-x-4 cursor-default"
            >
                <div className="w-full flex justify-center gap-x-4">
                    {["Ready", "to", "start"].map((word, i) => (
                        <motion.span
                            key={i}
                            variants={{ visible: { opacity: 1, y: 0 }, hidden: { opacity: 0, y: 30 } }}
                            whileHover={{ scale: 1.2, rotate: [0, -10, 10, -5, 5, 0], transition: { type: "spring" } }}
                        >
                            {word}
                        </motion.span>
                    ))}
                </div>
                <div className="w-full flex justify-center gap-x-4">
                    {["a", "project?"].map((word, i) => (
                        <motion.span
                            key={i}
                            variants={{ visible: { opacity: 1, y: 0 }, hidden: { opacity: 0, y: 30 } }}
                            whileHover={{ scale: 1.2, rotate: [0, -10, 10, -5, 5, 0], transition: { type: "spring" } }}
                            className={word === "project?" ? "text-gradient-animate" : ""}
                        >
                            {word}
                        </motion.span>
                    ))}
                </div>
            </motion.h2>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="pt-4"
            >
                <motion.a
                    whileHover={{ scale: 1.1, backgroundColor: '#008be0' }}
                    whileTap={{ scale: 0.9 }}
                    href="mailto:naimakanwal37@gmail.com"
                    className="btn-blue text-lg px-12 py-5 inline-block"
                >
                    Get In Touch Now
                </motion.a>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="pt-8 opacity-30 text-[10px] font-bold uppercase tracking-[0.3em] transition-colors"
            >
                Scroll to top for Social Media
            </motion.div>
        </section>
    );
};

export default Contact;
