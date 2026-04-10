import React from 'react';
import { motion } from 'motion/react';
import { Mail, Share2, Code, Github, Linkedin, Twitter } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-surface-low border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-headline text-6xl font-bold mb-8">
            LET'S <br/>
            <span className="text-primary">CONNECT.</span>
          </h2>
          <p className="text-text/70 text-xl mb-12 max-w-md">
            Currently seeking internship opportunities and collaborative projects. Drop a line if you want to build something intelligent.
          </p>
          
          <div className="space-y-6">
            <a href="mailto:hello@ankush.exe" className="flex items-center gap-4 group">
              <div className="w-12 h-12 glass-card rounded-full flex items-center justify-center group-hover:bg-primary group-hover:text-background transition-all">
                <Mail className="w-5 h-5" />
              </div>
              <span className="text-text font-label font-bold tracking-wider uppercase">ANKUSHPOONIA4896@GMAIL.COM</span>
            </a>
            
            <div className="flex gap-4 pt-4">
              {[Github, Linkedin, Twitter, Share2].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="w-12 h-12 glass-card rounded-full flex items-center justify-center text-text/60 hover:text-primary transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-card p-10 rounded-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl"></div>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="font-label text-[10px] uppercase tracking-widest text-text/40 font-bold">Full Name</label>
              <input 
                type="text" 
                className="w-full bg-surface-lowest border-none ring-1 ring-white/10 focus:ring-2 focus:ring-primary p-4 rounded-lg text-text placeholder:text-text/20 transition-all outline-none" 
                placeholder="John Doe" 
              />
            </div>
            <div className="space-y-2">
              <label className="font-label text-[10px] uppercase tracking-widest text-text/40 font-bold">Email Address</label>
              <input 
                type="email" 
                className="w-full bg-surface-lowest border-none ring-1 ring-white/10 focus:ring-2 focus:ring-primary p-4 rounded-lg text-text placeholder:text-text/20 transition-all outline-none" 
                placeholder="john@example.com" 
              />
            </div>
            <div className="space-y-2">
              <label className="font-label text-[10px] uppercase tracking-widest text-text/40 font-bold">Message</label>
              <textarea 
                className="w-full bg-surface-lowest border-none ring-1 ring-white/10 focus:ring-2 focus:ring-primary p-4 rounded-lg text-text placeholder:text-text/20 transition-all outline-none" 
                placeholder="Your vision starts here..." 
                rows={4}
              ></textarea>
            </div>
            <button 
              type="submit" 
              className="w-full bg-primary text-background py-4 font-label font-bold uppercase tracking-widest neon-glow-primary hover:scale-[1.02] active:scale-95 transition-all"
            >
              Send Transmission
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
