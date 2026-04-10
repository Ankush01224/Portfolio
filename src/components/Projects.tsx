import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Github, ArrowRight, Sparkles } from 'lucide-react';
import portfolioImage from "../assets/Portfolio.png";

const projects = [
{
    title: 'Featured Portfolio',
    description: 'Personal portfolio showcase highlighting key projects and skills.',
    tags: ['Portfolio', 'React', 'TypeScript'],
    image: portfolioImage,
    featured: true,
  },
  {
    title: 'AI assistant',
    description: 'An AI virtual AI Assistant that work in prompt.',
    tags: ['frontend', 'Typescript'],
    image: 'https://picsum.photos/seed/crypto/800/500',
    featured: false,
  },
  {
    title: 'Agrifarm',
    description: 'A Paltform that interact farmers with seller and laber with farmers',
    tags: ['Frontend', 'React, Tailwind CSS'],
    image: 'https://picsum.photos/seed/ai/800/500',
    featured: false,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 bg-surface-low">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-16">
          <div>
            <span className="text-primary font-label uppercase tracking-widest text-xs font-bold">Showcase</span>
            <h2 className="font-headline text-5xl font-bold mt-2">SELECTED WORKS</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={project.featured ? "md:col-span-8 group relative overflow-hidden rounded-xl bg-surface-lowest" : "md:col-span-4 glass-card rounded-xl overflow-hidden group"}
            >
              <div className={project.featured ? "h-[500px] overflow-hidden" : "h-64 overflow-hidden"}>
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className={project.featured ? "absolute inset-0 bg-gradient-to-t from-surface-lowest via-surface-lowest/40 to-transparent p-12 flex flex-col justify-end" : "p-8 space-y-4"}>
                <div className="space-y-4">
                  <div className="flex gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-white/10 text-text/80 text-[10px] font-label font-bold uppercase tracking-widest rounded-full backdrop-blur-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className={project.featured ? "font-headline text-4xl font-bold" : "font-headline text-2xl font-bold"}>
                    {project.title}
                  </h3>
                  <p className="text-text/60 max-w-xl text-lg">
                    {project.description}
                  </p>
                  <div className="flex gap-6 pt-4">
                    <a href="#" className="flex items-center gap-2 text-primary font-label text-sm font-bold uppercase tracking-widest hover:text-glow-cyan transition-all">
                      <ExternalLink className="w-4 h-4" /> Live Demo
                    </a>
                    <a href="#" className="flex items-center gap-2 text-text/40 font-label text-sm font-bold uppercase tracking-widest hover:text-text transition-all">
                      <Github className="w-4 h-4" /> Source
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Featured Small */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-12 bg-gradient-to-br from-surface-low to-surface-lowest p-[1px] rounded-xl group"
          >
            <div className="bg-surface-lowest h-full rounded-xl p-12 flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-1 space-y-6">
                <h3 className="font-headline text-3xl font-bold">The Portfolio Shell</h3>
                <p className="text-text/60">A lightweight, hyper-optimized portfolio engine for developers focused on performance and micro-interactions.</p>
                <button className="bg-surface border border-white/10 px-6 py-3 font-label text-xs font-bold uppercase tracking-widest hover:border-primary transition-all">
                  View Github Repository
                </button>
              </div>
              <div className="w-full md:w-1/3 aspect-square glass-card rounded-xl flex items-center justify-center">
                <Sparkles className="w-24 h-24 text-primary/20" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
