'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Linkedin, ExternalLink } from 'lucide-react';

const Contact = () => {
  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: 'abhishekgoyal5855@gmail.com',
      link: 'mailto:abhishekgoyal5855@gmail.com',
      color: 'terminal-lime',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 87199 05733',
      link: 'tel:+918719905733',
      color: 'terminal-cyan',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Jaipur, India',
      link: '#',
      color: 'terminal-purple',
    },
  ];

  const socialLinks = [
    {
      icon: Github,
      label: 'GitHub',
      url: 'https://github.com/abhishekgoyalp',
      username: 'abhishekgoyalp',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      url: 'https://linkedin.com/in/abhishekgoyal5855',
      username: 'abhishekgoyal5855',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="contact" className="py-20 bg-dark-900 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-12 text-terminal-green"
        >
          {'$ '}get_in_touch
        </motion.h2>

        {/* Contact Methods */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6 mb-12"
        >
          {contactMethods.map((method, i) => {
            const Icon = method.icon;
            return (
              <motion.a
                key={i}
                variants={itemVariants}
                href={method.link}
                className={`border border-${method.color}/30 rounded p-6 bg-dark-800/30 hover:bg-dark-800/60 transition-all duration-300 group glow-${method.color} cursor-pointer`}
              >
                <Icon className={`mb-4 text-${method.color} group-hover:scale-110 transition-transform`} size={32} />
                <p className={`text-${method.color} font-bold text-sm mb-2`}>{method.label}</p>
                <p className="text-gray-300 break-all">{method.value}</p>
              </motion.a>
            );
          })}
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="border border-terminal-cyan/30 rounded-lg p-8 bg-dark-800/30 mb-12 glow-cyan"
        >
          <h3 className="text-terminal-cyan font-bold text-lg mb-6">{'$ '}connect_with_me</h3>

          <div className="grid md:grid-cols-2 gap-6">
            {socialLinks.map((social, i) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={i}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-4 p-4 bg-dark-800/50 hover:bg-dark-700 rounded border border-dark-700 hover:border-terminal-lime transition-all group"
                >
                  <Icon className="text-terminal-lime group-hover:scale-125 transition-transform" size={24} />
                  <div>
                    <p className="text-terminal-lime font-bold text-sm">{social.label}</p>
                    <p className="text-gray-400 text-xs">{social.username}</p>
                  </div>
                  <ExternalLink className="ml-auto text-gray-600 group-hover:text-terminal-lime transition-colors opacity-0 group-hover:opacity-100" size={16} />
                </motion.a>
              );
            })}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center space-y-6"
        >
          <h3 className="text-2xl font-bold text-terminal-green">
            {'$ '}Let&apos;s build something amazing together
          </h3>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Whether you have a question or want to collaborate on a project, feel free to reach out. 
            I&apos;m always excited to work on challenging problems and help bring ideas to life.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:abhishekgoyal5855@gmail.com"
              className="px-8 py-3 bg-terminal-lime/20 hover:bg-terminal-lime/40 text-terminal-lime border border-terminal-lime rounded font-bold transition-all duration-300 hover:shadow-lg hover:shadow-terminal-lime/50"
            >
              Send Email
            </a>
            <a
              href="/Abhishek_Goyal_Resume_4YOE.pdf"
              download
              className="px-8 py-3 bg-terminal-cyan/20 hover:bg-terminal-cyan/40 text-terminal-cyan border border-terminal-cyan rounded font-bold transition-all duration-300 hover:shadow-lg hover:shadow-terminal-cyan/50"
            >
              Download Resume
            </a>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 pt-8 border-t border-dark-700 text-center text-gray-500 text-sm"
        >
          <p>
            {'$ '}Designed & built by <span className="text-terminal-lime">Abhishek Goyal</span> © 2026
          </p>
          <p className="mt-2">
            <span className="text-terminal-cyan">{'> '}</span>
            Built with React, Next.js, Tailwind CSS & Framer Motion
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
