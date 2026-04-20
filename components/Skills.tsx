'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

const Skills = () => {
  const [selectedCategory, setSelectedCategory] = useState<'technical' | 'tools'>('technical');

  const technicalSkills = [
    { name: 'Java', level: 95 },
    { name: 'Spring Boot', level: 90 },
    { name: 'Microservices', level: 88 },
    { name: 'REST APIs', level: 92 },
    { name: 'Apache Kafka', level: 85 },
    { name: 'RabbitMQ', level: 82 },
    { name: 'Docker', level: 85 },
    { name: 'System Design', level: 88 },
    { name: 'Apache Flink', level: 80 },
    { name: 'AWS', level: 75 },
    { name: 'SQL', level: 90 },
    { name: 'Stream Processing', level: 87 },
  ];

  const toolsSkills = [
    { name: 'IntelliJ IDEA', level: 95 },
    { name: 'Git & GitHub', level: 93 },
    { name: 'Docker & K8s', level: 80 },
    { name: 'Jenkins', level: 85 },
    { name: 'Postman', level: 90 },
    { name: 'VS Code', level: 92 },
    { name: 'Linux', level: 88 },
    { name: 'Jira', level: 85 },
    { name: 'Apache Maven', level: 88 },
    { name: 'MySQL', level: 87 },
    { name: 'MongoDB', level: 75 },
    { name: 'QuestDB', level: 82 },
  ];

  const skills = selectedCategory === 'technical' ? technicalSkills : toolsSkills;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="skills" className="py-20 bg-dark-950 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-12 text-terminal-green"
        >
          {'$ '}technical_skills
        </motion.h2>

        {/* Category Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex gap-4 mb-12"
        >
          {(['technical', 'tools'] as const).map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded border transition-all duration-300 capitalize font-mono text-sm ${
                selectedCategory === category
                  ? 'bg-terminal-lime/30 border-terminal-lime text-terminal-lime'
                  : 'bg-dark-800/30 border-gray-600 text-gray-400 hover:border-terminal-lime'
              }`}
            >
              {category} Skills
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8"
        >
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="space-y-2"
            >
              <div className="flex justify-between items-center">
                <span className="text-terminal-cyan font-mono text-sm">{skill.name}</span>
                <span className="text-terminal-lime text-xs">{skill.level}%</span>
              </div>

              {/* Animated Skill Bar */}
              <div className="relative h-2 bg-dark-800 rounded-full overflow-hidden border border-dark-700">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1.5, delay: i * 0.05, ease: 'easeOut' }}
                  viewport={{ once: true }}
                  className="h-full bg-gradient-to-r from-terminal-lime via-terminal-cyan to-terminal-purple rounded-full relative"
                >
                  {/* Glow effect */}
                  <motion.div
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent"
                  />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6 mt-16"
        >
          {[
            {
              title: 'Languages',
              skills: 'Java, PowerShell, Python, Groovy',
            },
            {
              title: 'Frameworks',
              skills: 'Spring Boot, Spring MVC, Apache Flink, RabbitMQ',
            },
            {
              title: 'Databases',
              skills: 'MySQL, MongoDB, QuestDB, Redis',
            },
          ].map((category, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
              viewport={{ once: true }}
              className="border border-terminal-purple/30 rounded p-4 bg-dark-800/30 glow-purple"
            >
              <h3 className="text-terminal-purple font-bold mb-3">{category.title}</h3>
              <p className="text-gray-300 text-sm">{category.skills}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
