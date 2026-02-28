import { motion } from 'motion/react';
import { Code2, Rocket, Globe, Award } from 'lucide-react';

const stats = [
  { label: 'Projects', value: '15+', icon: Code2, color: 'text-accent' },
  { label: 'Experience', value: '2+ Years', icon: Award, color: 'text-blue-500' },
  { label: 'Deployment', value: '100%', icon: Globe, color: 'text-emerald-500' },
  { label: 'Specialist', value: 'MERN', icon: Rocket, color: 'text-purple-500' },
];

export default function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Building the <span className="text-accent italic font-serif">Future</span> of Web
          </h2>
          <div className="space-y-6 text-gray-400 leading-relaxed text-lg">
            <p>
              I’m a MERN Stack Developer dedicated to building high-performance web applications.
            </p>
            <p>
              I specialize in building full-stack web applications using modern technologies such as React.js, Node.js, Express.js, and MongoDB. My work focuses on developing scalable backend APIs, creating responsive frontend interfaces, and ensuring smooth integration between systems.
            </p>
            <p>
              I also have experience deploying and managing web applications on VPS servers. I have deployed production applications on Hostinger VPS, handling server setup, domain configuration, and application deployment.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-full aspect-square max-w-[400px] mx-auto lg:max-w-none"
        >
          <div className="absolute inset-0 border-2 border-accent/20 rounded-3xl rotate-6" />
          <div className="absolute inset-0 border-2 border-blue-500/20 rounded-3xl -rotate-3" />
          <div className="absolute inset-0 glass rounded-3xl flex items-center justify-center p-6 sm:p-8 md:p-12 overflow-hidden group">
             <div className="grid grid-cols-2 gap-4 sm:gap-6 md:gap-8 w-full relative z-10">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.5 }}
                    className="text-center space-y-1 md:space-y-2"
                  >
                    <div className={`mx-auto w-10 h-10 md:w-12 md:h-12 rounded-xl bg-white/5 flex items-center justify-center ${stat.color}`}>
                      <stat.icon className="w-5 h-5 md:w-6 md:h-6" />
                    </div>
                    <div>
                      <p className="text-xl md:text-2xl font-bold text-white">{stat.value}</p>
                      <p className="text-[10px] uppercase tracking-widest text-gray-500">{stat.label}</p>
                    </div>
                  </motion.div>
                ))}
             </div>
             
             {/* Decorative Background Elements - Adjusted sizing and opacity */}
             <div className="absolute -top-5 -left-5 text-6xl md:text-8xl font-bold text-accent/5 select-none pointer-events-none">MERN</div>
             <div className="absolute -bottom-5 -right-5 text-6xl md:text-8xl font-bold text-blue-500/5 select-none pointer-events-none">STACK</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
