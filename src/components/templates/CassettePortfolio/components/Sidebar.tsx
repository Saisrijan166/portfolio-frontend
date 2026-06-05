'use client';

import React, { useEffect, useRef } from 'react';
import { CC, CASSETTE_COPY } from '../constants';
import type { CassetteSectionConfig, CassetteThemeTokens } from '../types';
import type { PortfolioData } from '../../shared/types';
import { Menu, X } from 'lucide-react';

interface SidebarProps {
  data: PortfolioData;
  sections: CassetteSectionConfig[];
  tokens: CassetteThemeTokens;
  theme: 'light' | 'dark';
}

// Animated spinning reel using canvas
function ReelCanvas({ size, isDark }: { size: number; isDark: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const angleRef  = useRef(0);
  const rafRef    = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width  = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width  = `${size}px`;
    canvas.style.height = `${size}px`;
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;
    const outerR = size / 2 - 3;
    const hubR   = size / 6;
    const spokeR = outerR - 4;
    const numSpokes = 5;

    const shellColor  = isDark ? '#1a1610' : '#2a2418';
    const reelColor   = isDark ? '#3a3020' : '#4a3c28';
    const hubColor    = isDark ? '#4a3c28' : '#6a5840';
    const spokeColor  = isDark ? '#5a4a30' : '#8a7050';
    const rimColor    = isDark ? '#6a5840' : '#9a8060';
    const shineColor  = isDark ? 'rgba(255,220,160,0.12)' : 'rgba(255,220,160,0.2)';

    const draw = () => {
      ctx.clearRect(0, 0, size, size);

      // Outer ring
      ctx.beginPath();
      ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
      ctx.fillStyle = reelColor;
      ctx.fill();

      // Rim
      ctx.beginPath();
      ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
      ctx.strokeStyle = rimColor;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Spokes
      for (let i = 0; i < numSpokes; i++) {
        const a = angleRef.current + (i / numSpokes) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * hubR, cy + Math.sin(a) * hubR);
        ctx.lineTo(cx + Math.cos(a) * spokeR, cy + Math.sin(a) * spokeR);
        ctx.strokeStyle = spokeColor;
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      // Hub
      ctx.beginPath();
      ctx.arc(cx, cy, hubR, 0, Math.PI * 2);
      ctx.fillStyle = hubColor;
      ctx.fill();
      ctx.strokeStyle = rimColor;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Center hole
      ctx.beginPath();
      ctx.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx.fillStyle = shellColor;
      ctx.fill();

      // Shine arc
      ctx.beginPath();
      ctx.arc(cx, cy, outerR - 6, -Math.PI * 0.7, -Math.PI * 0.2);
      ctx.strokeStyle = shineColor;
      ctx.lineWidth = 4;
      ctx.stroke();

      angleRef.current += 0.012;
      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafRef.current);
  }, [size, isDark]);

  return <canvas ref={canvasRef} style={{ borderRadius: '50%' }} />;
}

export const Sidebar = React.memo(function Sidebar({
  data, sections, tokens, theme,
}: SidebarProps) {
  const isDark    = theme === 'dark';
  const reelSize  = 88;
  const [activeId, setActiveId] = React.useState<string>('');
  const [isMobileNavOpen, setIsMobileNavOpen] = React.useState<boolean>(false);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -70% 0px' }
    );

    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  // Split sections into Side A and Side B for nav display
  const sideA = sections.filter(s => s.side === 'A');
  const sideB = sections.filter(s => s.side === 'B');

  const sideAColor = isDark ? 'text-[#e8864a]' : 'text-[#c8522a]';
  const sideBColor = isDark ? 'text-[#7ab0e8]' : 'text-[#2a5a9a]';
  const shellBg    = isDark ? 'bg-[#141210]' : 'bg-[#2a2418]';
  const shellBorder= isDark ? 'border-[#2e2820]' : 'border-[#1a1410]';
  const labelBg    = 'bg-[#f5ecd5]';
  const labelText  = 'text-[#1a1410]';

  return (
    <aside className={`${CC.shell} ${shellBg} ${shellBorder} border-r`}>

      {/* Nav Toggle FAB - Sticky/Fixed on mobile */}
      <button
        className={`lg:hidden fixed bottom-6 right-5 z-[60] p-3 rounded-2xl border shadow-lg backdrop-blur-md transition-all ${isDark ? 'bg-[#141210] text-[#a09070] border-[#2e2820] hover:bg-[#2e2820]' : 'bg-[#2a2418] text-[#c8b890] border-[#1a1410] hover:bg-[#3a3020]'}`}
        onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
        aria-label="Toggle navigation menu"
      >
        {isMobileNavOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Top bar — brand strip */}
      <div className={CC.shellTopBar}>
        <span className={`${CC.shellBrand} ${isDark ? 'text-[#6a5a40]' : 'text-[#a09070]'}`}>
          {CASSETTE_COPY.tapeBrand}
        </span>
        <span className={`${CC.shellType} ${isDark ? 'text-[#4a3c28]' : 'text-[#6a5840]'}`}>
          {CASSETTE_COPY.tapeType}
        </span>
      </div>

      {/* Cassette window with reels */}
      <div className={`${CC.cassetteWindow} ${isDark ? 'bg-[#0e0c08] border-[#2e2820]' : 'bg-[#1a1410] border-[#3a3020]'}`}>
        <div className={CC.reelContainer}>
          {/* Left reel */}
          <div className={CC.reel}>
            <ReelCanvas size={reelSize} isDark={isDark} />
          </div>

          {/* Tape bridge */}
          <div className={CC.tapeBridge}>
            <div className={`${CC.tapeGuide} ${isDark ? 'bg-[#3a2a10]' : 'bg-[#2a1e0a]'}`} />
            <span className={`${CC.tapeCounter} ${isDark ? 'text-[#6a5a40]' : 'text-[#4a3a20]'} font-mono`}>
              {String(sections.length).padStart(2, '0')}:{String(sections.length * 12).padStart(3, '0')}
            </span>
            <div className={`${CC.tapeGuide} ${isDark ? 'bg-[#3a2a10]' : 'bg-[#2a1e0a]'}`} />
          </div>

          {/* Right reel */}
          <div className={CC.reel}>
            <ReelCanvas size={reelSize} isDark={isDark} />
          </div>
        </div>
      </div>

      {/* Cassette label */}
      <div className={`${CC.cassetteLabel} ${labelBg} ${isDark ? 'border-[#c8b890]' : 'border-[#b8a880]'}`}>
        <p className={`${CC.labelBrand} ${isDark ? 'text-[#6a5a40]' : 'text-[#8a7050]'} font-mono`}>
          ◈ PORTFOLIO / {new Date().getFullYear()}
        </p>
        <h1 className={`${CC.labelName} ${labelText}`}>{data.identity?.name ?? 'Your Name'}</h1>
        <h2 className={`${CC.labelRole} ${isDark ? 'text-[#4a3a28]' : 'text-[#5a4a30]'}`}>
          {data.identity?.roleTitle ?? ''}
        </h2>
        <div className={`${CC.labelLine} ${isDark ? 'bg-[#c8b890]' : 'bg-[#b8a880]'}`} />
        <div className={CC.labelSideRow}>
          <span className={`${CC.labelSideA} ${sideAColor}`}>◀ SIDE A</span>
          <span className={`${CC.labelRuntime} ${isDark ? 'text-[#6a5a40]' : 'text-[#8a7050]'}`}>
            {sections.length} tracks
          </span>
          <span className={`${CC.labelSideB} ${sideBColor}`}>SIDE B ▶</span>
        </div>
      </div>

      {/* Desktop Nav tracks */}
      <nav className={`${CC.navTrack} hidden lg:block`} aria-label="Portfolio sections">
        {/* Side A */}
        {sideA.length > 0 && (
          <div className="mb-2">
            <p className={`${CC.navTrackLabel} ${sideAColor} font-mono px-3`}>── SIDE A ──</p>
            {sideA.map((s, i) => (
              <a key={s.id} href={`#${s.id}`}
                className={`${CC.navItem} ${activeId === s.id ? (isDark ? 'bg-[#2e2820] text-[#a09070]' : 'bg-[#3a3020] text-[#c8b890]') : (isDark ? 'hover:bg-[#2e2820] text-[#a09070]' : 'hover:bg-[#3a3020] text-[#c8b890]')} group`}
              >
                <span className={`${CC.navDot} ${isDark ? 'border-[#e8864a]' : 'border-[#c8522a]'} border-2 ${activeId === s.id ? (isDark ? 'bg-[#e8864a]' : 'bg-[#c8522a]') : ''}`} />
                <span className={`${CC.navSide} ${sideAColor}`}>A{i + 1}</span>
                <span className={`${CC.navLabel} text-[11px]`}>{s.id}</span>
                <span className={`${CC.navArrow} ${sideAColor}`}>▶</span>
              </a>
            ))}
          </div>
        )}

        {/* Side B */}
        {sideB.length > 0 && (
          <div>
            <p className={`${CC.navTrackLabel} ${sideBColor} font-mono px-3`}>── SIDE B ──</p>
            {sideB.map((s, i) => (
              <a key={s.id} href={`#${s.id}`}
                className={`${CC.navItem} ${activeId === s.id ? (isDark ? 'bg-[#2e2820] text-[#a09070]' : 'bg-[#3a3020] text-[#c8b890]') : (isDark ? 'hover:bg-[#2e2820] text-[#a09070]' : 'hover:bg-[#3a3020] text-[#c8b890]')} group`}
              >
                <span className={`${CC.navDot} ${isDark ? 'border-[#7ab0e8]' : 'border-[#2a5a9a]'} border-2 ${activeId === s.id ? (isDark ? 'bg-[#7ab0e8]' : 'bg-[#2a5a9a]') : ''}`} />
                <span className={`${CC.navSide} ${sideBColor}`}>B{i + 1}</span>
                <span className={`${CC.navLabel} text-[11px]`}>{s.id}</span>
                <span className={`${CC.navArrow} ${sideBColor}`}>▶</span>
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Mobile Nav Drawer */}
      <div className="lg:hidden">
        <div 
          className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300 ${isMobileNavOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
          onClick={() => setIsMobileNavOpen(false)}
        />
        <nav 
          className={`fixed inset-y-0 left-0 z-50 w-64 ${isDark ? 'bg-[#141210] border-[#2e2820]' : 'bg-[#2a2418] border-[#1a1410]'} border-r p-6 overflow-y-auto transform transition-transform duration-300 ease-in-out flex flex-col ${isMobileNavOpen ? 'translate-x-0' : '-translate-x-full'}`}
          aria-label="Mobile Navigation"
        >
          <div className="flex items-center justify-between mb-8">
            <p className={`text-xs uppercase tracking-[0.2em] font-bold ${isDark ? 'text-[#e8864a]' : 'text-[#c8522a]'}`}>TRACKS</p>
          </div>
          {sideA.length > 0 && (
            <div className="mb-2">
              <p className={`${CC.navTrackLabel} ${sideAColor} font-mono px-3`}>── SIDE A ──</p>
              {sideA.map((s, i) => (
                <a key={`mobile-${s.id}`} href={`#${s.id}`}
                  onClick={() => setIsMobileNavOpen(false)}
                  className={`${CC.navItem} ${activeId === s.id ? (isDark ? 'bg-[#2e2820] text-[#a09070]' : 'bg-[#3a3020] text-[#c8b890]') : (isDark ? 'hover:bg-[#2e2820] text-[#a09070]' : 'hover:bg-[#3a3020] text-[#c8b890]')} group`}
                >
                  <span className={`${CC.navDot} ${isDark ? 'border-[#e8864a]' : 'border-[#c8522a]'} border-2 ${activeId === s.id ? (isDark ? 'bg-[#e8864a]' : 'bg-[#c8522a]') : ''}`} />
                  <span className={`${CC.navSide} ${sideAColor}`}>A{i + 1}</span>
                  <span className={`${CC.navLabel} text-[11px]`}>{s.id}</span>
                  <span className={`${CC.navArrow} ${sideAColor}`}>▶</span>
                </a>
              ))}
            </div>
          )}
          {sideB.length > 0 && (
            <div>
              <p className={`${CC.navTrackLabel} ${sideBColor} font-mono px-3`}>── SIDE B ──</p>
              {sideB.map((s, i) => (
                <a key={`mobile-${s.id}`} href={`#${s.id}`}
                  onClick={() => setIsMobileNavOpen(false)}
                  className={`${CC.navItem} ${activeId === s.id ? (isDark ? 'bg-[#2e2820] text-[#a09070]' : 'bg-[#3a3020] text-[#c8b890]') : (isDark ? 'hover:bg-[#2e2820] text-[#a09070]' : 'hover:bg-[#3a3020] text-[#c8b890]')} group`}
                >
                  <span className={`${CC.navDot} ${isDark ? 'border-[#7ab0e8]' : 'border-[#2a5a9a]'} border-2 ${activeId === s.id ? (isDark ? 'bg-[#7ab0e8]' : 'bg-[#2a5a9a]') : ''}`} />
                  <span className={`${CC.navSide} ${sideBColor}`}>B{i + 1}</span>
                  <span className={`${CC.navLabel} text-[11px]`}>{s.id}</span>
                  <span className={`${CC.navArrow} ${sideBColor}`}>▶</span>
                </a>
              ))}
            </div>
          )}
        </nav>
      </div>

      {/* Shell bottom */}
      <div className={CC.shellBottom}>
        <span className={`${CC.shellBottomText} ${isDark ? 'text-[#3a3020]' : 'text-[#5a4a30]'}`}>
          C-90 · NORMAL
        </span>
        <span className={`${CC.shellBottomText} ${isDark ? 'text-[#3a3020]' : 'text-[#5a4a30]'}`}>
          IEC I
        </span>
      </div>
    </aside>
  );
});
