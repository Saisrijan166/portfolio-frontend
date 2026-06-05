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

  // If in preview mode, don't use interaction overlays
  const handleClickLeft = isPreview ? undefined : onPrev;
  const handleClickRight = isPreview ? undefined : onNext;

  return (
    <div className="flex w-full h-full relative overflow-visible" style={{ perspective: '2000px', contain: 'layout paint' }}>
      {/* Left Page Base — shows the DESTINATION left page during forward turns, 
          or stays as current during backward turns (underneath the flipping page) */}
      <div 
        className={`${STYLES.pageLeft} ${themeStyles.pageLeftBg}`}
        onClick={handleClickLeft}
        style={{
          cursor: isPreview ? 'default' : 'pointer',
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
          cursor: isPreview ? 'default' : 'pointer',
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

      {/* Forward Turn Animation */}
      {isTurning && turnDirection === 'forward' && (
        <div 
          className="absolute top-0 bottom-0 right-0 w-1/2"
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

      {/* Backward Turn Animation */}
      {isTurning && turnDirection === 'backward' && (
        <div 
          className="absolute top-0 bottom-0 left-0 w-1/2"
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
    </div>
  );
}
