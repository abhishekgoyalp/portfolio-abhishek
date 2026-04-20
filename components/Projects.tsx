'use client';

import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Real-Time Streaming Data Pipeline',
      description: 'Built a real-time Flink pipeline processing 1M Kafka events/day with <1s latency ingestion into QuestDB.',
      highlights: [
        'Improved data reliability by 99% via schema evolution, deduplication, and watermarking',
        'Achieved 5× throughput improvement by replacing JDBC sink with custom ILP-based QuestDB connector',
        'Implemented DLQ handling for fault tolerance',
      ],
      tech: ['Apache Flink', 'Apache Kafka', 'QuestDB', 'Java', 'ILP'],
      metrics: ['1M events/day', '<1s latency', '99% reliability', '5× improvement'],
    },
    {
      title: 'Google Directory Identity Management',
      description: 'Streamlined identity management processes, reducing manual efforts by 80% through complete automation.',
      highlights: [
        'Developed microservice handling full employee lifecycle (New Hire, Update, Terminate, Leave, Rehire)',
        'Implemented CSV-based data input integration',
        'Built group-based licensing with customer-provided mappings on UI',
      ],
      tech: ['Java', 'Spring Framework', 'RabbitMQ', 'Docker', 'Jenkins'],
      metrics: ['80% reduction', '100% automation', 'Multi-tenant'],
    },
  ];

  return (
    <section id="projects" className="py-20 bg-dark-900 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-12 text-terminal-green"
        >
          {'$ '}featured_projects
        </motion.h2>

        <div className="space-y-6">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="border border-terminal-cyan/30 rounded-lg overflow-hidden bg-dark-800/30 hover:bg-dark-800/50 transition-all duration-300 group glow-cyan"
            >
              <div className="p-6">
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <h3 className="text-terminal-cyan font-bold text-xl mb-2">{project.title}</h3>
                    <p className="text-gray-300 mb-4">{project.description}</p>
                  </div>
                  <ExternalLink className="text-gray-400 group-hover:text-terminal-lime transition-colors flex-shrink-0" size={20} />
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
                  {project.metrics.map((metric, j) => (
                    <div key={j} className="bg-dark-700/30 rounded px-3 py-2 text-center">
                      <p className="text-terminal-lime text-sm font-mono">{metric}</p>
                    </div>
                  ))}
                </div>

                {/* Highlights */}
                <div className="mb-4">
                  {project.highlights.map((highlight, j) => (
                    <motion.p
                      key={j}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: 0.1 + j * 0.05 }}
                      viewport={{ once: true }}
                      className="text-gray-300 text-sm flex gap-2 mb-2"
                    >
                      <span className="text-terminal-purple">✓</span>
                      <span>{highlight}</span>
                    </motion.p>
                  ))}
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, j) => (
                    <motion.span
                      key={j}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: 0.15 + j * 0.05 }}
                      viewport={{ once: true }}
                      className="px-3 py-1 bg-terminal-lime/10 border border-terminal-lime/30 text-terminal-lime text-xs rounded-full"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
