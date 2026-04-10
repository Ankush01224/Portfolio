import React from 'react';
import { motion } from 'motion/react';

const milestones = [
  {
    title: 'B.Tech in CSE (AIML)',
    subtitle: "Bachelor's Degree",
    description: 'Specializing in Artificial Intelligence and Machine Learning. Focusing on building high-performance systems and neural architectures.',
    color: 'bg-primary',
  },
  
  
];

export default function Experience() {
  return (
    <section id="experience" className="py-32 bg-background">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-24">
          <h2 className="font-headline text-4xl font-bold mb-4">AI assistant</h2>
          <div className="h-1 w-12 bg-primary mx-auto"></div>
        </div>

        <div className="relative space-y-16">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary via-secondary to-transparent -translate-x-1/2 hidden md:block"></div>

          {milestones.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-0 ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className={`w-full md:w-1/2 ${i % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16'}`}>
                <h4 className={`font-label ${item.color.replace('bg-', 'text-')} font-bold tracking-widest text-xs uppercase mb-2`}>{item.date}</h4>
                <h3 className="font-headline text-2xl font-bold">{item.title}</h3>
                <p className="text-text/60 text-sm mt-2">{item.description}</p>
              </div>
              
              <div className={`absolute left-[-4px] md:left-1/2 w-4 h-4 ${item.color} rounded-full -translate-x-1/2 ring-8 ${item.color.replace('bg-', 'ring-')}/20`}></div>
              
              <div className={`w-full md:w-1/2 ${i % 2 === 0 ? 'md:pl-16' : 'md:pr-16 md:text-right'}`}>
                <span className="text-text/80 font-bold text-sm">{item.subtitle}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
