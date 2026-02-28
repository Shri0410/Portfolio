import { motion } from 'motion/react';
import { ExternalLink, Github, Folder } from 'lucide-react';

const projects = [
  {
    title: 'GemsMuse',
    description: 'A premium platform for gemstone enthusiasts and collectors.',
    tech: ['React', 'Node.js', 'MongoDB'],
    link: 'https://github.com/Shri0410/GemsMuse'
  },
  {
    title: 'UBS-Bill',
    description: 'Utility billing system designed for efficiency and accuracy.',
    tech: ['Express', 'React', 'MongoDB'],
    link: 'https://github.com/Shri0410/UBS-Bill'
  },
  {
    title: 'Ration2.0',
    description: 'Modernized ration distribution management system.',
    tech: ['MERN Stack', 'REST API'],
    link: 'https://github.com/Shri0410/Ration2.0'
  },
  {
    title: 'SportXClub',
    description: 'Sports club management and booking platform.',
    tech: ['React', 'Node.js', 'Tailwind'],
    link: 'https://github.com/Shri0410/SportXClub'
  },
  {
    title: 'E-Commerce-ReactJS',
    description: 'Full-featured e-commerce storefront with cart and checkout.',
    tech: ['React', 'Redux', 'Firebase'],
    link: 'https://github.com/Shri0410/E-Commerce-ReactJS'
  },
  {
    title: 'SAMGRA-LOGIC',
    description: 'Complex logic implementation for Samgra platform.',
    tech: ['JavaScript', 'Node.js'],
    link: 'https://github.com/Shri0410/SAMGRA-LOGIC'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Work</h2>
            <p className="text-gray-500">A selection of my recent development projects.</p>
          </div>
          <a 
            href="https://github.com/Shri0410?tab=repositories" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-accent hover:underline font-mono text-sm"
          >
            View all repositories <ExternalLink size={16} />
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass p-8 rounded-3xl group hover:border-accent/50 transition-all flex flex-col h-full"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 rounded-2xl bg-accent/10 text-accent">
                  <Folder size={24} />
                </div>
                <div className="flex gap-4 text-gray-500">
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    <Github size={20} />
                  </a>
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-3 group-hover:text-accent transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-400 mb-6 flex-grow">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {project.tech.map(t => (
                  <span key={t} className="text-[10px] font-mono uppercase tracking-wider px-2 py-1 rounded-md bg-white/5 text-gray-500">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
