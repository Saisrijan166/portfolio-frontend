import React, { useEffect, useState } from 'react';
import type { PortfolioData } from '../types';
import { STYLES, SPREAD_NAMES } from '../constants';
import PageLeft from './PageLeft';
import PageRight from './PageRight';

interface Props {
  data: PortfolioData;
  currentSpread: number;
  themeStyles: typeof STYLES.light | typeof STYLES.dark;
  isTurning: boolean;
  turnDirection: 'forward' | 'backward' | null;
  onNext: () => void;
  onPrev: () => void;
  isPreview: boolean;
}

export default function Spread({
  data, currentSpread, themeStyles, isTurning, turnDirection, onNext, onPrev, isPreview
}: Props) {
  const [renderSpread, setRenderSpread] = useState(currentSpread);
  const [nextSpread, setNextSpread] = useState(currentSpread);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    let mounted = true;

    if (isTurning) {
      if (turnDirection === 'forward') {
        queueMicrotask(() => {
          if (mounted) setNextSpread(currentSpread + 1);
        });
      } else if (turnDirection === 'backward') {
        queueMicrotask(() => {
          if (mounted) setNextSpread(currentSpread - 1);
        });
      }
    } else {
      queueMicrotask(() => {
        if (!mounted) return;
        setRenderSpread(currentSpread);
        setNextSpread(currentSpread);
      });
    }

    return () => {
      mounted = false;
    };
  }, [currentSpread, isTurning, turnDirection]);

  // Desktop only: click pages to turn. Mobile: use prev/next buttons only.
  const handleClickLeft = isPreview || isMobile ? undefined : onPrev;
  const handleClickRight = isPreview || isMobile ? undefined : onNext;

  return (
    <div className="flex flex-col sm:flex-row w-full h-full relative overflow-visible" style={{ perspective: '2000px', contain: 'layout paint' }}>
      {/* Mobile spread label */}
      <div className="sm:hidden text-center py-3 text-[10px] uppercase tracking-widest opacity-50 font-serif">
        {SPREAD_NAMES[renderSpread]} — {renderSpread + 1} / {SPREAD_NAMES.length}
      </div>
      {/* Left Page Base — shows the DESTINATION left page during forward turns, 
          or stays as current during backward turns (underneath the flipping page) */}
      <div 
        className={`${STYLES.pageLeft} ${themeStyles.pageLeftBg}`}
        onClick={handleClickLeft}
        style={{
          cursor: isPreview || isMobile ? 'default' : 'pointer',
          zIndex: 1,
          pointerEvents: isTurning ? 'none' : undefined
        }}
      >
        <div className={STYLES.pageInner}>
          <PageLeft data={data} spreadIndex={isTurning && turnDirection === 'forward' ? nextSpread : renderSpread} />
          <div className={`${STYLES.pageNumber} ${themeStyles.muted}`}>
            {(isTurning && turnDirection === 'forward' ? nextSpread : renderSpread) * 2 + 1}
          </div>
        </div>
      </div>

      {/* Gutter */}
      <div className={STYLES.gutter} />

      {/* Right Page Base — shows the DESTINATION right page during backward turns,
          or stays as current during forward turns (underneath the flipping page) */}
      <div 
        className={`${STYLES.pageRight} ${themeStyles.pageRightBg}`}
        onClick={handleClickRight}
        style={{
          cursor: isPreview || isMobile ? 'default' : 'pointer',
          zIndex: 1,
          pointerEvents: isTurning ? 'none' : undefined
        }}
      >
        <div className={STYLES.pageInner}>
          <div className={`${STYLES.runningHeader} ${themeStyles.muted}`}>
            {SPREAD_NAMES[isTurning && turnDirection === 'backward' ? nextSpread : renderSpread]}
          </div>
          <PageRight data={data} spreadIndex={isTurning && turnDirection === 'backward' ? nextSpread : renderSpread} />
          <div className={`${STYLES.pageNumber} ${themeStyles.muted}`}>
            {(isTurning && turnDirection === 'backward' ? nextSpread : renderSpread) * 2 + 2}
          </div>
        </div>
      </div>

      {/* Forward Turn Animation — desktop only */}
      {isTurning && turnDirection === 'forward' && (
        <div 
          className="absolute top-0 bottom-0 right-0 w-1/2 hidden sm:block"
          style={{
            transformOrigin: 'left center',
            animation: 'turnForward 600ms cubic-bezier(0.645, 0.045, 0.355, 1.000) forwards',
            zIndex: 10,
            transformStyle: 'preserve-3d'
          }}
        >
          {/* Front Face (Current Right Page) */}
          <div 
            className={`${STYLES.pageRight} ${themeStyles.pageRightBg} absolute inset-0 w-full`}
            style={{ backfaceVisibility: 'hidden', borderLeft: 'none', transform: 'translateZ(1px)' }}
          >
            <div className={STYLES.pageInner}>
              <div className={`${STYLES.runningHeader} ${themeStyles.muted}`}>
                {SPREAD_NAMES[renderSpread]}
              </div>
              <PageRight data={data} spreadIndex={renderSpread} />
              <div className={`${STYLES.pageNumber} ${themeStyles.muted}`}>
                {renderSpread * 2 + 2}
              </div>
            </div>
          </div>
          
          {/* Back Face (Next Left Page) */}
          <div 
            className={`${STYLES.pageLeft} ${themeStyles.pageLeftBg} absolute inset-0 w-full`}
            style={{ 
              backfaceVisibility: 'hidden', 
              transform: 'rotateY(180deg) translateZ(1px)',
              borderRight: 'none'
            }}
          >
            <div className={STYLES.pageInner}>
              <PageLeft data={data} spreadIndex={nextSpread} />
              <div className={`${STYLES.pageNumber} ${themeStyles.muted}`}>
                {nextSpread * 2 + 1}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Backward Turn Animation — desktop only */}
      {isTurning && turnDirection === 'backward' && (
        <div 
          className="absolute top-0 bottom-0 left-0 w-1/2 hidden sm:block"
          style={{
            transformOrigin: 'right center',
            animation: 'turnBackward 600ms cubic-bezier(0.645, 0.045, 0.355, 1.000) forwards',
            zIndex: 10,
            transformStyle: 'preserve-3d'
          }}
        >
          {/* Front Face (Current Left Page) */}
          <div 
            className={`${STYLES.pageLeft} ${themeStyles.pageLeftBg} absolute inset-0 w-full`}
            style={{ backfaceVisibility: 'hidden', borderRight: 'none', transform: 'translateZ(1px)' }}
          >
            <div className={STYLES.pageInner}>
              <PageLeft data={data} spreadIndex={renderSpread} />
              <div className={`${STYLES.pageNumber} ${themeStyles.muted}`}>
                {renderSpread * 2 + 1}
              </div>
            </div>
          </div>
          
          {/* Back Face (Next Right Page) */}
          <div 
            className={`${STYLES.pageRight} ${themeStyles.pageRightBg} absolute inset-0 w-full`}
            style={{ 
              backfaceVisibility: 'hidden', 
              transform: 'rotateY(-180deg) translateZ(1px)',
              borderLeft: 'none'
            }}
          >
            <div className={STYLES.pageInner}>
              <div className={`${STYLES.runningHeader} ${themeStyles.muted}`}>
                {SPREAD_NAMES[nextSpread]}
              </div>
              <PageRight data={data} spreadIndex={nextSpread} />
              <div className={`${STYLES.pageNumber} ${themeStyles.muted}`}>
                {nextSpread * 2 + 2}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile navigation buttons */}
      {!isPreview && (
        <div className="sm:hidden flex items-center justify-between w-full py-4 px-2">
          <button
            onClick={onPrev}
            disabled={renderSpread === 0}
            className="text-[12px] uppercase tracking-widest font-serif px-4 py-2 border border-current opacity-60 hover:opacity-100 disabled:opacity-20 disabled:cursor-not-allowed transition-opacity"
          >
            ← Prev
          </button>
          <div className="flex gap-1.5">
            {Array.from({ length: SPREAD_NAMES.length }).map((_, i) => (
              <div
                key={i}
                className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                  i === renderSpread ? 'bg-current opacity-80' : 'bg-current opacity-20'
                }`}
              />
            ))}
          </div>
          <button
            onClick={onNext}
            disabled={renderSpread === SPREAD_NAMES.length - 1}
            className="text-[12px] uppercase tracking-widest font-serif px-4 py-2 border border-current opacity-60 hover:opacity-100 disabled:opacity-20 disabled:cursor-not-allowed transition-opacity"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}
