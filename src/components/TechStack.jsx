import { motion } from 'motion/react';
import { Code2, Database, Server, Globe, Cpu, Layout } from 'lucide-react';

const skills = [
    { name: 'React.js', icon: Layout, color: 'text-blue-400', level: 90 },
    { name: 'Node.js', icon: Server, color: 'text-green-500', level: 85 },
    { name: 'Express.js', icon: Code2, color: 'text-gray-300', level: 85 },
    { name: 'MongoDB', icon: Database, color: 'text-green-600', level: 80 },
    { name: 'REST APIs', icon: Globe, color: 'text-orange-400', level: 90 },
    { name: 'VPS Deployment', icon: Cpu, color: 'text-purple-400', level: 75 },
];

function SkillBar({ name, level, color }) {
    return (
        <div className="space-y-2">
            <div className="flex justify-between text-sm font-medium">
                <span className="text-gray-300">{name}</span>
                <span className="text-accent">{level}%</span>
            </div>
            <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-full bg-gradient-to-r from-accent to-blue-500 rounded-full`}
                />
            </div>
        </div>
    );
}

export default function TechStack() {
    return (
        <section id="tech" className="section-padding bg-white/[0.02]">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">Tech Stack</h2>
                    <p className="text-gray-500">The tools I use to bring ideas to life.</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6 mb-20">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5, backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
                            className="glass p-6 md:p-8 rounded-2xl flex flex-col items-center justify-center gap-4 transition-all"
                        >
                            <skill.icon className={`w-8 h-8 md:w-10 md:h-10 ${skill.color}`} />
                            <span className="font-medium text-xs md:text-sm text-center">{skill.name}</span>
                        </motion.div>
                    ))}
                </div>

                <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
                    <div className="space-y-8">
                        <h3 className="text-2xl font-bold mb-6">Proficiency</h3>
                        <div className="space-y-6">
                            {skills.map((skill) => (
                                <SkillBar key={skill.name} {...skill} />
                            ))}
                        </div>
                    </div>

                    <div className="grid gap-8">
                        <div className="glass p-8 rounded-3xl">
                            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <Server className="text-accent" /> Backend Expertise
                            </h3>
                            <ul className="space-y-3 text-gray-400">
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                                    Scalable RESTful API Design
                                </li>
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                                    Authentication & Authorization (JWT)
                                </li>
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                                    Database Modeling & Optimization
                                </li>
                            </ul>
                        </div>
                        <div className="glass p-8 rounded-3xl">
                            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <Cpu className="text-blue-500" /> DevOps & Deployment
                            </h3>
                            <ul className="space-y-3 text-gray-400">
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                    Hostinger VPS Management
                                </li>
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                    Linux Server Configuration
                                </li>
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                    Domain & DNS Setup
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
