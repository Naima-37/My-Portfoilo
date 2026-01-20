import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Contact = () => {
    const [result, setResult] = useState("");
    const [status, setStatus] = useState(null); 

    const onSubmit = async (event) => {
        event.preventDefault();
        setStatus("sending");
        setResult("Sending....");

        const formData = new FormData(event.target);
        // Replace YOUR_ACCESS_KEY_HERE with your Web3Forms Access Key
        formData.append("access_key", "932c625b-9e73-401c-b4fc-5fc8cb3e18f4");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                setStatus("success");
                setResult("Form Submitted Successfully");
                event.target.reset();
            } else {
                console.log("Error", data);
                setStatus("error");
                setResult(data.message);
            }
        } catch (error) {
            console.log("Error", error);
            setStatus("error");
            setResult("An error occurred. Please try again later.");
        }
    };

    return (
        <section id="contact" className="min-h-screen flex flex-col items-center justify-center space-y-12 py-20 px-4 relative overflow-hidden text-center">
            {/* Background Accent */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />

            <div className="relative z-10 w-full max-w-4xl mx-auto space-y-12">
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
                    <div className="w-full flex flex-wrap justify-center gap-x-4">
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
                    <div className="w-full flex flex-wrap justify-center gap-x-4">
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
                    className="w-full max-w-2xl mx-auto"
                >
                    <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                        <div className="space-y-2 group">
                            <label className="text-xs font-bold uppercase tracking-widest text-white/50 group-focus-within:text-blue-400 transition-colors px-2">Name</label>
                            <input
                                type="text"
                                name="name"
                                required
                                placeholder="Your Name"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all text-white placeholder:text-white/20"
                            />
                        </div>
                        <div className="space-y-2 group">
                            <label className="text-xs font-bold uppercase tracking-widest text-white/50 group-focus-within:text-blue-400 transition-colors px-2">Email</label>
                            <input
                                type="email"
                                name="email"
                                required
                                placeholder="name@example.com"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all text-white placeholder:text-white/20"
                            />
                        </div>
                        <div className="md:col-span-2 space-y-2 group">
                            <label className="text-xs font-bold uppercase tracking-widest text-white/50 group-focus-within:text-blue-400 transition-colors px-2">Message</label>
                            <textarea
                                name="message"
                                required
                                rows="5"
                                placeholder="What's on your mind?"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all text-white placeholder:text-white/20 resize-none"
                            ></textarea>
                        </div>

                        <div className="md:col-span-2 flex flex-col items-center gap-6 pt-4">
                            <motion.button
                                type="submit"
                                disabled={status === 'sending'}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className={`btn-blue text-lg px-12 py-5 w-full md:w-auto min-w-[200px] flex items-center justify-center gap-3 ${status === 'sending' ? 'opacity-70 cursor-not-allowed' : ''}`}
                            >
                                {status === 'sending' ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        Sending...
                                    </>
                                ) : "Send Message"}
                            </motion.button>

                            <AnimatePresence mode="wait">
                                {status === 'success' && (
                                    <motion.p
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="text-green-400 font-bold uppercase tracking-widest text-xs"
                                    >
                                        ✓ Message Sent Successfully!
                                    </motion.p>
                                )}
                                {status === 'error' && (
                                    <motion.p
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="text-red-400 font-bold uppercase tracking-widest text-xs"
                                    >
                                        ✕ {result || "Something went wrong"}
                                    </motion.p>
                                )}
                            </AnimatePresence>
                        </div>
                    </form>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="pt-8 opacity-30 text-[10px] font-bold uppercase tracking-[0.3em]"
                >
                    Scroll to top for Social Media
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
