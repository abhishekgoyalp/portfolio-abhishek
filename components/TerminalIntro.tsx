'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const TerminalIntro = () => {
  const [displayedText, setDisplayedText] = useState('');
  const fullText = 'abhishek@portfolio:~$ ';

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < fullText.length) {
        setDisplayedText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        stagger: 0.1,
        delayChildren: 2.5,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-dark-950 pt-20 px-4">
      <div className="max-w-4xl w-full">
        {/* Terminal window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="border border-terminal-green/30 rounded-lg overflow-hidden bg-dark-900/50 backdrop-blur-sm shadow-2xl glow-green"
        >
          {/* Terminal header */}
          <div className="bg-dark-850 border-b border-terminal-green/20 px-4 py-2 flex items-center gap-2">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <span className="text-gray-400 text-sm ml-2">abhishek@portfolio ~ 127.0.0.1</span>
          </div>

          {/* Terminal content */}
          <div className="p-8 font-mono">
            {/* Welcome text with typing effect */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-terminal-lime mb-6 flex items-center"
            >
              <span>{displayedText}</span>
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="ml-1"
              >
                _
              </motion.span>
            </motion.div>

            {/* Welcome message */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.5, duration: 0.6 }}
              className="space-y-4"
            >
              <p className="text-terminal-green">
                <span className="text-terminal-purple">{'> '}</span>
                Welcome to my portfolio!
              </p>
              <p className="text-gray-300">
                <span className="text-terminal-purple">{'> '}</span>
                I&apos;m a Backend Engineer passionate about building scalable systems
              </p>
              <p className="text-gray-300">
                <span className="text-terminal-purple">{'> '}</span>
                Specializing in Java, Spring Boot, Microservices, and Cloud-native systems
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12"
            >
              {[
                { label: 'Years of Experience', value: '3.5+' },
                { label: 'Projects Completed', value: '20+' },
                { label: 'Languages & Tools', value: '15+' },
                { label: 'Clients Served', value: '5+' },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="border border-terminal-cyan/30 rounded p-4 bg-dark-800/30 hover:bg-dark-800/50 transition-colors"
                >
                  <div className="text-terminal-cyan text-lg font-bold">{stat.value}</div>
                  <div className="text-gray-400 text-xs">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* Call to action */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3.5, duration: 0.6 }}
              className="mt-12 flex flex-wrap gap-4"
            >
              <a
                href="#about"
                className="px-6 py-3 bg-terminal-lime/20 hover:bg-terminal-lime/40 text-terminal-lime border border-terminal-lime rounded transition-all duration-300 hover:shadow-lg hover:shadow-terminal-lime/50"
              >
                {'$ '}learn more
              </a>
              <a
                href="https://github.com/abhishekgoyalp"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-terminal-cyan/20 hover:bg-terminal-cyan/40 text-terminal-cyan border border-terminal-cyan rounded transition-all duration-300 hover:shadow-lg hover:shadow-terminal-cyan/50"
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/abhishekgoyal5855"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-terminal-purple/20 hover:bg-terminal-purple/40 text-terminal-purple border border-terminal-purple rounded transition-all duration-300 hover:shadow-lg hover:shadow-terminal-purple/50"
              >
                LinkedIn
              </a>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-center mt-12 text-terminal-lime"
        >
          <div className="text-2xl">↓</div>
          <p className="text-xs text-gray-400">Scroll to explore</p>
        </motion.div>
      </div>
    </section>
  );
};

export default TerminalIntro;
