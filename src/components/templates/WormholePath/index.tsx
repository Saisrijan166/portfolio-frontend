import React from 'react';
import { WormholeProps } from './types';
import { useTemplateTheme } from '../shared/useTemplateTheme';
import { Scene } from './components/Scene';
import './style.css'; // Add CSS animations

export const WormholePath: React.FC<WormholeProps> = ({ data, isPreview }) => {
  const { theme, toggleTheme } = useTemplateTheme('wormhole-theme');
  const activeTheme = theme === 'dark' ? 'cosmos' : 'paper'; // Mapping dark->cosmos, light->paper

  const handleToggleTheme = () => {
    toggleTheme();
  };

  return (
    <div 
      className="relative w-screen h-screen overflow-hidden font-sans select-none"
      style={{
        backgroundColor: activeTheme === 'cosmos' ? '#020208' : '#f5f0e8',
        color: activeTheme === 'cosmos' ? '#fff' : '#000',
      }}
    >
      <Scene 
        data={data} 
        theme={activeTheme} 
        onToggleTheme={handleToggleTheme}
        isPreview={isPreview}
      />

      {isPreview && (
        <div className="absolute inset-0 z-[300] pointer-events-none flex items-center justify-center bg-black/20 backdrop-blur-[1px]">
          <div className="bg-black/60 text-white px-6 py-3 rounded-full text-sm font-medium tracking-wide">
            Scroll to navigate
          </div>
        </div>
      )}
    </div>
  );
};

export default WormholePath;
