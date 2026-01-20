import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Services from './components/Services';
import Contact from './components/Contact';

import Background from './components/Background';

function App() {
    const [theme, setTheme] = useState('dark');

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    };

    return (
        <div className="min-h-screen transition-colors duration-500 overflow-x-hidden relative">
            <Navbar theme={theme} toggleTheme={toggleTheme} />
            <Background />

            <main className="space-y-12 pb-16 relative z-10">
                <Hero />
                <About />
                <Skills />
                <Projects />
                <Services />
                <Contact />
            </main>

            <footer className="py-12 border-t border-black/5 dark:border-white/5 text-center relative z-10">
                <p className="opacity-50 text-[10px] font-bold uppercase tracking-[0.3em] transition-colors">
                    © {new Date().getFullYear()} Naima Portfolio. All Rights Reserved.
                </p>
            </footer>
        </div>
    );
}

export default App;
