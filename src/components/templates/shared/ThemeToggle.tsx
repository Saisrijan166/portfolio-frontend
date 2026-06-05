import React from 'react';
import { Moon, Sun } from 'lucide-react';

interface ThemeToggleProps {
  theme: 'light' | 'dark';
  onToggle: () => void;
  className?: string;
  style?: React.CSSProperties;
  variant?: 'terminal' | 'glass' | 'brutalist' | 'spatial' | 'editorial' | 'constellation' | 'default';
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, onToggle, className = '', style, variant = 'default' }) => {
  if (variant === 'terminal') {
    return (
      <button
        onClick={onToggle}
        style={style}
        className={`fixed top-3 z-50 right-4 cursor-pointer px-2 lg:px-3 py-0.5 lg:py-1 font-mono text-xs sm:text-base border-2 transition-all group ${
          theme === 'dark' 
            ? 'border-green-500 text-green-500 bg-black hover:bg-green-500 hover:text-black' 
            : 'border-black text-black bg-white hover:bg-black hover:text-white'
        } ${className}`}
        aria-label="Toggle theme"
      >
        <span className="opacity-0 group-hover:opacity-100 mr-2">{'>'}</span>
        {theme === 'dark' ? 'SYS.DARK' : 'SYS.LIGHT'}
        <span className="animate-pulse ml-1">_</span>
      </button>
    );
  }

  if (variant === 'glass') {
    return (
      <button
        onClick={onToggle}
        style={style}
        className={`fixed top-6 right-6 z-50 cursor-pointer w-14 h-14 rounded-[40%] flex items-center justify-center transition-all duration-700 backdrop-blur-xl shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] border border-white/20 hover:scale-110 hover:rounded-full ${
          theme === 'dark'
            ? 'bg-gradient-to-br from-indigo-900/50 to-purple-900/50 text-indigo-200 shadow-indigo-500/20'
            : 'bg-gradient-to-br from-white/60 to-white/30 text-amber-500 shadow-amber-500/20'
        } ${className}`}
        aria-label="Toggle theme"
      >
        <div className={`transition-transform duration-700 ${theme === 'dark' ? 'rotate-180 scale-110' : 'rotate-0 scale-100'}`}>
          {theme === 'dark' ? <Moon className="w-6 h-6" /> : <Sun className="w-6 h-6" />}
        </div>
      </button>
    );
  }

  if (variant === 'brutalist') {
    return (
      <button
        onClick={onToggle}
        style={style}
        className={`fixed bottom-4 right-4 z-50 cursor-pointer px-4 py-1 font-black uppercase tracking-tighter text-xs sm:text-base border-4 border-black transition-all hover:-translate-y-1 hover:translate-x-1 shadow-[4px_4px_0_0_#000] active:shadow-[0_0_0_0_#000] active:translate-y-0 active:translate-x-0 ${
          theme === 'dark'
            ? 'bg-yellow-400 text-black hover:bg-white'
            : 'bg-white text-black hover:bg-pink-500 shadow-[4px_4px_0_0_red] active:shadow-[0_0_0_0_#000] active:translate-y-0 active:translate-x-0'
        } ${className}`}
        aria-label="Toggle theme"
      >
        {theme === 'dark' ? 'KILL LIGHT' : 'IGNITE'}
      </button>
    );
  }

  if (variant === 'spatial') {
    return (
      <button
        onClick={onToggle}
        style={style}
        className={`cursor-pointer z-50 fixed top-6 right-6 group [perspective:1000px] ${className}`}
        aria-label="Toggle theme"
      >
        <div className={`relative w-12 h-12 transition-transform duration-1000 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] ${
          theme === 'dark' ? '[transform:rotateX(180deg)]' : ''
        }`}>
          {/* Front */}
          <div className="absolute inset-0 [backface-visibility:hidden] bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl flex items-center justify-center border border-gray-200">
            <Sun className="w-6 h-6 text-orange-500" />
          </div>
          {/* Back */}
          <div className="absolute inset-0 [backface-visibility:hidden] bg-gray-900/90 backdrop-blur-sm rounded-2xl shadow-xl flex items-center justify-center border border-gray-700 [transform:rotateX(180deg)_rotateY(180deg)]">
            <Moon className="w-6 h-6 text-blue-400" />
          </div>
        </div>
      </button>
    );
  }

  if (variant === 'editorial') {
    return (
      <button
        onClick={onToggle}
        style={style}
        className={`fixed bottom-2 right-2 lg:top-6 lg:right-6 lg:bottom-auto z-50 cursor-pointer flex items-center gap-3 px-3 lg:px-4 py-1.5 rounded-full border transition-all duration-500 font-serif italic text-xs lg:text-base ${
          theme === 'dark'
            ? 'bg-[#1a1a1a] text-[#d4af37] border-[#d4af37]/30 hover:border-[#d4af37]'
            : 'bg-[#f4f1ea] text-[#2c2c2c] border-black/20 hover:border-black'
        } ${className}`}
        aria-label="Toggle theme"
      >
        <span className={`w-2 h-2 rounded-full transition-colors duration-500 ${theme === 'dark' ? 'bg-[#d4af37]' : 'bg-black'}`} />
        {theme === 'dark' ? 'Dark' : 'Light'}
      </button>
    );
  }

  if (variant === 'constellation') {
    return (
      <button
        onClick={onToggle}
        style={style}
        className={`fixed z-50 top-4 right-4 sm:top-6 sm:right-6 cursor-pointer px-4 py-2 rounded-full border border-white/20 transition-all font-mono text-xs uppercase tracking-wider backdrop-blur-md shadow-lg ${
          theme === 'dark'
            ? 'bg-[#0f172a]/80 text-white hover:bg-[#0f172a]'
            : 'bg-white/80 text-black border-black/20 hover:bg-white shadow-black/5'
        } ${className}`}
        aria-label="Toggle theme"
      >
        {theme === 'dark' ? 'COSMOS MODE' : 'PAPER MODE'}
      </button>
    );
  }

  return (
    <button
      onClick={onToggle}
      style={style}
      className={`fixed z-50 top-4 right-4 sm:top-6 sm:right-6 flex items-center justify-center p-1 w-20 h-9 rounded-full transition-all duration-500 ease-in-out cursor-pointer overflow-hidden shadow-lg ${
        theme === 'dark' 
          ? 'bg-slate-900 border border-slate-700 shadow-[inset_0_2px_12px_rgba(0,0,0,0.8)]' 
          : 'bg-sky-300 border border-sky-200 shadow-[inset_0_2px_10px_rgba(255,255,255,0.6)]'
      } ${className}`}
      data-tooltip="THEMES"
      aria-label="Toggle theme"
    >
      {/* Background scenery */}
      <div className={`absolute inset-0 transition-opacity duration-700 ${theme === 'dark' ? 'opacity-100' : 'opacity-0'}`}>
        {/* Stars */}
        <div className="absolute top-1.5 right-3 w-px h-px bg-white rounded-full shadow-[0_0_2px_1px_rgba(255,255,255,0.8)] animate-pulse" />
        <div className="absolute top-4 right-6 w-0.5 h-0.5 bg-white rounded-full shadow-[0_0_2px_1px_rgba(255,255,255,0.6)]" />
        <div className="absolute bottom-2 right-2 w-px h-px bg-white rounded-full opacity-50" />
      </div>
      <div className={`absolute inset-0 transition-opacity duration-700 ${theme === 'light' ? 'opacity-100' : 'opacity-0'}`}>
        {/* Clouds */}
        <div className="absolute top-1 left-3 w-5 h-2 bg-white/70 rounded-full blur-[0.5px]" />
        <div className="absolute top-5 left-5 w-4 h-1.5 bg-white/60 rounded-full blur-[0.5px]" />
      </div>

      {/* The sliding orb */}
      <div 
        className={`relative w-7 h-7 rounded-full transition-all duration-500 ease-[cubic-bezier(0.68,-0.55,0.26,1.55)] flex items-center justify-center shadow-[0_0_10px_rgba(0,0,0,0.2)] ${
          theme === 'dark'
            ? 'translate-x-5 bg-slate-200'
            : '-translate-x-5 bg-yellow-300'
        }`}
      >
        {/* Inner glow/shadow for 3D effect */}
        <div className="absolute inset-0 rounded-full shadow-[inset_-2px_-2px_4px_rgba(0,0,0,0.2),inset_2px_2px_4px_rgba(255,255,255,0.8)]" />
        
        {theme === 'dark' ? (
          <Moon className="w-4 h-4 text-slate-800 z-10" strokeWidth={2.5} />
        ) : (
          <Sun className="w-4 h-4 text-orange-600 z-10" strokeWidth={2.5} />
        )}
      </div>
    </button>
  );
};
