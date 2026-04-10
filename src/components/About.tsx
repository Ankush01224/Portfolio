import React from 'react';
import { motion } from 'motion/react';
import { Terminal } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-surface-low relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="font-headline text-4xl font-bold tracking-tight">
            THE INTERSECTION OF <br/>
            <span className="text-secondary">CODE & COGNITION</span>
          </h2>
          <p className="text-text/70 text-lg leading-relaxed">
            Passionate CS Engineering student at the intersection of Frontend Design and Machine Learning. I build high-performance, intelligent web experiences that aren't just fast—they're intuitive. 
          </p>
          <div className="grid grid-cols-2 gap-8 py-4">
            <div>
              <span className="block text-primary font-headline text-4xl font-bold">2+</span>
              <span className="text-text/40 text-xs uppercase tracking-widest font-label">Years Coding</span>
            </div>
            <div>
              <span className="block text-secondary font-headline text-4xl font-bold">10+</span>
              <span className="text-text/40 text-xs uppercase tracking-widest font-label">Projects Completed</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-card p-1 rounded-xl"
        >
          <div className="bg-surface-lowest p-8 rounded-lg space-y-6">
            <div className="flex gap-4 items-center">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Terminal className="text-primary w-6 h-6" />
              </div>
              <h3 className="font-headline font-bold text-lg uppercase tracking-wider">Engineering Focus</h3>
            </div>
            <p className="text-text/60 text-sm leading-relaxed">
              Currently exploring Neural Networks and Computer Vision while perfecting the art of React-based state management. I believe the next generation of web apps will be defined by their ability to anticipate user needs through ML.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
