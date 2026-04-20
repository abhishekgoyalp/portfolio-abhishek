'use client';

import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-20 bg-dark-900 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-12 text-terminal-green"
        >
          {'$ '}about_me
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6 text-gray-300"
          >
            <p>
              I&apos;m a Backend Engineer with <span className="text-terminal-cyan font-bold">3.5+ years</span> of experience 
              in designing and implementing scalable microservices using Java and Spring Boot.
            </p>

            <p>
              My passion lies in building <span className="text-terminal-lime font-bold">high-performance systems</span> that 
              handle complex business logic efficiently. I specialize in REST APIs, stream processing, and system integrations.
            </p>

            <p>
              At <span className="text-terminal-purple font-bold">In Time Tec</span>, I worked on real-time data processing systems, 
              and at <span className="text-terminal-purple font-bold">RoboMQ</span>, I optimized cloud infrastructure 
              leading to 15x performance improvements.
            </p>

            <p>
              I&apos;m always eager to learn new technologies and adopt best practices in software engineering. 
              When I&apos;m not coding, I love exploring new tools and contributing to tech communities.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="border border-terminal-cyan/30 rounded-lg p-6 bg-dark-800/30 space-y-4"
          >
            <h3 className="text-terminal-lime text-lg font-bold">{'$ '} Quick Facts</h3>
            
            <div className="space-y-3">
              {[
                { label: 'Location', value: 'Jaipur, India' },
                { label: 'Current Role', value: 'Software Engineer @ In Time Tec' },
                { label: 'Education', value: 'B.Tech CS (GPA: 9.37/10)' },
                { label: 'Specialization', value: 'Microservices & Backend Systems' },
                { label: 'Frameworks', value: 'Spring Boot, Collection Framework' },
                { label: 'Contact', value: 'abhishekgoyal5855@gmail.com' },
              ].map((fact, i) => (
                <div key={i} className="border-b border-dark-700 pb-3">
                  <p className="text-terminal-purple text-sm">{fact.label}</p>
                  <p className="text-gray-300 font-mono text-sm mt-1">{fact.value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
