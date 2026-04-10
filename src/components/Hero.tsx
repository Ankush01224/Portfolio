import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import heroImg from "../assets/hero.png";


export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 overflow-hidden bg-background">
      {/* Decorative Emitters */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-secondary/10 blur-[100px] rounded-full"></div>
      
      <div className="max-w-7xl mx-auto w-full relative z-10 grid lg:grid-cols-2 items-center gap-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="inline-block px-4 py-1.5 glass-card rounded-full">
            <span className="text-primary font-label text-[10px] uppercase tracking-[0.2em] font-bold">AVAILABLE FOR HIRE</span>
          </div>
          
          <h1 className="font-headline text-6xl md:text-8xl font-bold tracking-tight leading-[0.9]">
            ANKUSH<span className="text-primary">.</span>
          </h1>
          
          <p className="font-headline text-xl md:text-3xl text-text/80 font-light max-w-xl leading-relaxed">
            Frontend Developer | <span className="text-primary">CSE AIML Student</span>
          </p>
          
          <p className="font-body text-lg text-text/60 max-w-lg">
            Building the future of the web with AI-driven intelligence. Architecting digital experiences that merge technical precision with aesthetic fluidity.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary text-background px-8 py-4 font-label font-bold uppercase tracking-wider neon-glow-primary flex items-center gap-2"
            >
              View Projects <ArrowRight className="w-4 h-4" />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-surface-low border border-white/10 text-secondary px-8 py-4 font-label font-bold uppercase tracking-wider hover:bg-surface transition-all"
            >
              Contact Me
            </motion.a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="hidden lg:block"
        >
          <div className="relative w-full aspect-square glass-card rounded-full flex items-center justify-center p-8 group">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-full blur-xl group-hover:scale-110 transition-transform duration-700"></div>


          <img
              src={heroImg}
              alt="Ankush Developer Portrait"
              className="w-full h-full object-cover rounded-full ring-2 ring-primary/30 shadow-2xl developer-portrait"
          />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
