import React from 'react';
import { motion } from 'motion/react';
import { Code, Rocket, Brain, Database, Cpu, Globe, Layout, Smartphone } from 'lucide-react';

const skills = [
  { name: 'JavaScript', icon: Code, color: 'text-primary', level: 90 },
  { name: 'React', icon: Rocket, color: 'text-primary', level: 85 },
  { name: 'Python (AI)', icon: Brain, color: 'text-secondary', level: 75 },
  { name: 'C++', icon: Database, color: 'text-secondary', level: 80 },
  { name: 'HTML/CSS', icon: Layout, color: 'text-primary', level: 95 },
  { name: 'Java', icon: Cpu, color: 'text-secondary', level: 70 },
  { name: 'AIML', icon: Globe, color: 'text-primary', level: 50 },
  { name: 'MERN Devloper', icon: Smartphone, color: 'text-secondary', level: 60 },
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-headline text-5xl font-bold mb-4"
          >
            TECH STACK
          </motion.h2>
          <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary mx-auto"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card p-8 group transition-all duration-500 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <skill.icon className={`w-10 h-10 ${skill.color} mb-4 block drop-shadow-[0_0_8px_rgba(0,245,255,0.5)]`} />
              <h4 className="font-headline font-bold text-xl mb-2">{skill.name}</h4>
              <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden mt-4">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className={`h-full ${skill.color.replace('text-', 'bg-')}`}
                ></motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
