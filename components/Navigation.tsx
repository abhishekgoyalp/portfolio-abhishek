'use client';

import { useState } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 w-full bg-dark-900/80 backdrop-blur-md border-b border-terminal-green/20 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="text-terminal-lime font-bold text-xl"
        >
          {'$ '}
          <span className="text-terminal-cyan">Abhishek</span>
        </motion.div>

        <div className="hidden md:flex items-center gap-8">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-gray-300 hover:text-terminal-lime transition-colors duration-300 text-sm"
            >
              {item.name}
            </a>
          ))}
          <a
            href="/Abhishek_Goyal_Resume_4YOE.pdf"
            download
            className="flex items-center gap-2 px-4 py-2 bg-terminal-lime/20 hover:bg-terminal-lime/40 text-terminal-lime border border-terminal-lime rounded transition-all duration-300"
          >
            <Download size={16} />
            Resume
          </a>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-terminal-lime"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-dark-850 border-t border-terminal-green/20 p-4"
        >
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="block py-2 text-gray-300 hover:text-terminal-lime transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </a>
          ))}
          <a
            href="/Abhishek_Goyal_Resume_4YOE.pdf"
            download
            className="flex items-center gap-2 mt-4 px-4 py-2 bg-terminal-lime/20 hover:bg-terminal-lime/40 text-terminal-lime border border-terminal-lime rounded"
          >
            <Download size={16} />
            Download Resume
          </a>
        </motion.div>
      )}
    </nav>
  );
}
