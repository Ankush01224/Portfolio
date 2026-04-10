import React from 'react';
import { Terminal, Code, Share2, User } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-surface-lowest w-full py-12 flex flex-col items-center gap-6 border-t border-white/5">
      <div className="flex gap-10">
        {[Terminal, Code, Share2, User].map((Icon, i) => (
          <Icon 
            key={i}
            className="w-5 h-5 text-text/20 hover:text-secondary transition-colors duration-500 cursor-pointer" 
          />
        ))}
      </div>
      <p className="font-label uppercase tracking-[0.2em] text-[10px] text-text/20">
        © 2024 ANKUSH | BUILT WITH <span className="text-primary">KINETIC LUMINESCENCE</span>
      </p>
    </footer>
  );
}
