'use client';

import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const Experience = () => {
  const jobs = [
    {
      title: 'Software Engineer',
      company: 'In Time Tec, Jaipur',
      period: 'Nov 2024 - Present',
      achievements: [
        'Collaborated with business stakeholders to design and implement backend solutions.',
        'Built scalable backend services using Java for real-time data processing systems.',
        'Integrated Kafka-based messaging systems for handling high-throughput data streams.',
        'Gained exposure to stream processing using Apache Flink.',
      ],
    },
    {
      title: 'Associate Software Engineer',
      company: 'RoboMQ Private Limited, Jaipur',
      period: 'Jul 2022 - Oct 2024',
      achievements: [
        'Automated Exchange Online mailbox management using PowerShell, improving operational efficiency by 100%.',
        'Enhanced Azure AD Connector performance by implementing OkHttpClient and batch processing, reducing payload processing time by 15x.',
        'Integrated Identity Management Systems with IT service management tools (Jira, Zendesk), reducing manual workload by 80%.',
        'Enabled successful client onboarding through effective system integration.',
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 bg-dark-950 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-12 text-terminal-green"
        >
          {'$ '}work_experience
        </motion.h2>

        <div className="space-y-6">
          {jobs.map((job, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="border border-terminal-lime/30 rounded-lg p-6 bg-dark-800/30 hover:bg-dark-800/50 transition-all duration-300 glow-green"
            >
              <div className="flex items-start gap-4">
                <Briefcase className="text-terminal-lime mt-1 flex-shrink-0" size={24} />
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2">
                    <div>
                      <h3 className="text-terminal-cyan font-bold text-lg">{job.title}</h3>
                      <p className="text-terminal-lime text-sm">{job.company}</p>
                    </div>
                    <span className="text-gray-400 text-sm whitespace-nowrap">{job.period}</span>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {job.achievements.map((achievement, j) => (
                      <motion.li
                        key={j}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.2 + j * 0.1 }}
                        viewport={{ once: true }}
                        className="text-gray-300 flex gap-2"
                      >
                        <span className="text-terminal-purple">▸</span>
                        <span>{achievement}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
