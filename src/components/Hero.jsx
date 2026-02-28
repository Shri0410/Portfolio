import { motion } from 'motion/react';
import { Github, Linkedin, Mail, Instagram, ExternalLink } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10"
      >
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-accent font-mono text-sm tracking-widest uppercase mb-4 block"
        >
          MERN Stack Developer
        </motion.span>

        <h1 className="text-5xl sm:text-6xl md:text-8xl font-bold tracking-tighter mb-6">
          <span className="text-gradient">SHRINIVAS</span>
        </h1>

        <p className="max-w-xl mx-auto text-gray-400 text-lg md:text-xl mb-10 font-light leading-relaxed">
          Crafting scalable MERN stack applications and architecting robust backend systems with precision.
        </p>

        <div className="flex items-center justify-center gap-4 sm:gap-6">
          <a
            href="https://github.com/Shri0410"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 sm:p-3 rounded-full glass hover:text-accent transition-colors shrink-0"
          >
            <Github size={22} className="sm:w-6 sm:h-6" />
          </a>
          <a
            href="https://www.linkedin.com/in/shrinivas-waghmare-754145248/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 sm:p-3 rounded-full glass hover:text-accent transition-colors shrink-0"
          >
            <Linkedin size={22} className="sm:w-6 sm:h-6" />
          </a>
          <a
            href="https://www.instagram.com/shrinivasw94?igsh=MTJ0NG96bTRudjdkYw=="
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 sm:p-3 rounded-full glass hover:text-accent transition-colors shrink-0"
          >
            <Instagram size={22} className="sm:w-6 sm:h-6" />
          </a>
          <a
            href="mailto:waghmareshrinivas007@gmail.com"
            className="p-2.5 sm:p-3 rounded-full glass hover:text-accent transition-colors shrink-0"
          >
            <Mail size={22} className="sm:w-6 sm:h-6" />
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-gray-500">Scroll to explore</span>
        <div className="w-px h-12 bg-gradient-to-b from-accent to-transparent" />
      </motion.div>
    </section>
  );
}
